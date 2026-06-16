# GFPGAN face restoration
import numpy as np
import cv2
from models.loader import load_gfpgan
from utils.image_io import bgr_to_rgb, rgb_to_bgr

def restore_faces(img: np.ndarray) -> np.ndarray:
    restorer = load_gfpgan()
    rgb = bgr_to_rgb(img)

    _, _, restored_faces = restorer.enhance(
        rgb,
        has_aligned=False,
        only_center_face=False,
        paste_back=True,
    )

    if restored_faces is None:
        return img  # No faces found, return original

    result = rgb_to_bgr(restored_faces)
    return result