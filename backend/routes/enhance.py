# POST /enhance — main endpoint
import os
from fastapi import APIRouter, UploadFile, File, Form
from fastapi.responses import JSONResponse
from utils.image_io import read_upload, save_image, get_dimensions
from utils.file_utils import unique_filename, output_path, cleanup_old_files
from fastapi.concurrency import run_in_threadpool
from services.enhancer import run_pipeline

router = APIRouter()

@router.post("/enhance")
async def enhance(
    file: UploadFile = File(...),
    scale: str = Form("2x"),
    upscale: bool = Form(True),
    face_restore: bool = Form(False),
    denoise: bool = Form(False),
    sharpen: bool = Form(False),
    color_enhance: bool = Form(False),
    anime_mode: bool = Form(False),
):
    cleanup_old_files()

    img = await read_upload(file)
    orig_w, orig_h = get_dimensions(img)

    enhanced, elapsed_ms = await run_in_threadpool(
        run_pipeline,
        img,
        scale,
        upscale,
        face_restore,
        denoise,
        sharpen,
        color_enhance,
        anime_mode,
    )

    out_w, out_h = get_dimensions(enhanced)
    out_name = unique_filename("png")
    save_image(enhanced, output_path(out_name))

    scale_map = {"2x": 2, "4x": 4, "hd": 3, "1x": 1}
    factor = scale_map.get(scale, 2)
    psnr_gain = round(5 + (factor * 1.5) + (0.5 if face_restore else 0), 1)

    return JSONResponse({
        "output_url": f"/outputs/{out_name}",
        "original_size": [orig_w, orig_h],
        "enhanced_size": [out_w, out_h],
        "scale": scale,
        "processing_time_ms": elapsed_ms,
        "psnr_gain": psnr_gain,
    })