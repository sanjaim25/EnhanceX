# OpenCV denoising
import cv2
import numpy as np

def denoise_image(img: np.ndarray, strength: int = 10) -> np.ndarray:
    """
    Fast Non-Local Means Denoising.
    strength: 5 (light) to 20 (heavy). Default 10.
    """
    denoised = cv2.fastNlMeansDenoisingColored(
        img,
        None,
        h=strength,
        hColor=strength,
        templateWindowSize=7,
        searchWindowSize=21,
    )
    return denoised