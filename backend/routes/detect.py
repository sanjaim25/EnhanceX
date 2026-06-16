# POST /detect — auto-detect mode
from fastapi import APIRouter, UploadFile, File
from utils.image_io import read_upload
from utils.auto_detect import detect_faces, detect_blur, detect_anime

router = APIRouter()

@router.post("/detect")
async def detect(file: UploadFile = File(...)):
    img = await read_upload(file)
    return {
        "has_face": detect_faces(img),
        "is_anime": detect_anime(img),
        "blur_score": detect_blur(img),
    }