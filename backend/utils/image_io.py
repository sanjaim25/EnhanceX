# Read / write / validate images
import cv2
import numpy as np
from PIL import Image
from fastapi import UploadFile, HTTPException
import os

ALLOWED_TYPES = {"image/png", "image/jpeg", "image/webp"}
MAX_MB = int(os.getenv("MAX_FILE_SIZE_MB", 25))

async def read_upload(file: UploadFile) -> np.ndarray:
    if file.content_type not in ALLOWED_TYPES:
        raise HTTPException(400, f"Unsupported format: {file.content_type}. Use PNG, JPG, or WEBP.")

    data = await file.read()
    if len(data) > MAX_MB * 1024 * 1024:
        raise HTTPException(413, f"File too large. Max {MAX_MB}MB.")

    arr = np.frombuffer(data, np.uint8)
    img = cv2.imdecode(arr, cv2.IMREAD_COLOR)
    if img is None:
        raise HTTPException(400, "Could not decode image. File may be corrupt.")
    return img  # BGR numpy array

def save_image(img: np.ndarray, path: str):
    cv2.imwrite(path, img)

def bgr_to_rgb(img: np.ndarray) -> np.ndarray:
    return cv2.cvtColor(img, cv2.COLOR_BGR2RGB)

def rgb_to_bgr(img: np.ndarray) -> np.ndarray:
    return cv2.cvtColor(img, cv2.COLOR_RGB2BGR)

def get_dimensions(img: np.ndarray):
    h, w = img.shape[:2]
    return w, h