# Unsharp mask sharpening
import cv2
import numpy as np

def sharpen_image(img: np.ndarray, amount: float = 1.2) -> np.ndarray:
    """Unsharp mask sharpening."""
    blurred = cv2.GaussianBlur(img, (0, 0), 3)
    sharpened = cv2.addWeighted(img, 1 + amount, blurred, -amount, 0)
    return np.clip(sharpened, 0, 255).astype(np.uint8)