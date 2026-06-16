# Real-ESRGAN inference
import numpy as np
from models.loader import load_realesrgan

def upscale_image(img: np.ndarray, scale: str = "2x", anime_mode: bool = False) -> np.ndarray:
    scale_map = {"2x": 2, "4x": 4, "hd": 4, "1x": 1}
    factor = scale_map.get(scale, 2)

    if factor == 1:
        return img  # No upscaling, just pass through

    upsampler = load_realesrgan(scale=factor, anime=anime_mode)
    output, _ = upsampler.enhance(img, outscale=factor)
    return output