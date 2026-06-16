# Pipeline orchestrator
import numpy as np
import time
from services.upscale import upscale_image
from services.face_restore import restore_faces
from services.denoise import denoise_image
from services.sharpen import sharpen_image
from services.color_enhance import enhance_colors

def run_pipeline(
    img: np.ndarray,
    scale: str = "2x",
    upscale: bool = True,
    face_restore: bool = False,
    denoise: bool = False,
    sharpen: bool = False,
    color_enhance: bool = False,
    anime_mode: bool = False,
) -> tuple[np.ndarray, float]:
    start = time.time()

    if upscale or anime_mode:
        img = upscale_image(img, scale=scale, anime_mode=anime_mode)

    if face_restore:
        img = restore_faces(img)

    if denoise:
        img = denoise_image(img)

    if sharpen:
        img = sharpen_image(img)

    if color_enhance:
        img = enhance_colors(img)

    elapsed_ms = round((time.time() - start) * 1000, 1)
    return img, elapsed_ms