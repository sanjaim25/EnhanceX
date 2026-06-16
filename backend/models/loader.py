# Load / cache model weights
import importlib
import os
import sys

import torch
from dotenv import load_dotenv

load_dotenv()

DEVICE = os.getenv("MODEL_DEVICE", "cpu")
MODELS_DIR = os.path.dirname(__file__)

_cache = {}


def _ensure_torchvision_compat():
    legacy_module = "torchvision.transforms.functional_tensor"
    if legacy_module in sys.modules:
        return

    # BasicSR still imports the pre-0.17 torchvision path.
    import torchvision
    functional = importlib.import_module("torchvision.transforms.functional")
    sys.modules[legacy_module] = functional


def get_device():
    if DEVICE == "cuda" and torch.cuda.is_available():
        return "cuda"
    return "cpu"


def load_realesrgan(scale: int = 4, anime: bool = False):
    key = f"realesrgan_{scale}x{'_anime' if anime else ''}"
    if key in _cache:
        return _cache[key]

    _ensure_torchvision_compat()
    from basicsr.archs.rrdbnet_arch import RRDBNet
    from realesrgan import RealESRGANer

    if anime:
        model = RRDBNet(
            num_in_ch=3,
            num_out_ch=3,
            num_feat=64,
            num_block=6,
            num_grow_ch=32,
            scale=4,
        )
        weights = os.path.join(MODELS_DIR, "realesrgan_anime.pth")
        scale = 4
    elif scale == 2:
        model = RRDBNet(
            num_in_ch=3,
            num_out_ch=3,
            num_feat=64,
            num_block=23,
            num_grow_ch=32,
            scale=2,
        )
        weights = os.path.join(MODELS_DIR, "realesrgan_x2.pth")
    else:
        model = RRDBNet(
            num_in_ch=3,
            num_out_ch=3,
            num_feat=64,
            num_block=23,
            num_grow_ch=32,
            scale=4,
        )
        weights = os.path.join(MODELS_DIR, "realesrgan_x4.pth")

    upsampler = RealESRGANer(
        scale=scale,
        model_path=weights,
        model=model,
        device=get_device(),
        half=False,
        tile=400,
        tile_pad=10,
        pre_pad=0,
    )
    _cache[key] = upsampler
    return upsampler


def load_gfpgan():
    if "gfpgan" in _cache:
        return _cache["gfpgan"]

    _ensure_torchvision_compat()
    import gfpgan.utils as gfpgan_utils
    from gfpgan import GFPGANer

    original_face_helper = gfpgan_utils.FaceRestoreHelper

    class ProjectFaceRestoreHelper(original_face_helper):
        def __init__(self, *args, model_rootpath=None, **kwargs):
            super().__init__(*args, model_rootpath=MODELS_DIR, **kwargs)

    weights = os.path.join(MODELS_DIR, "gfpgan_v1.4.pth")
    gfpgan_utils.FaceRestoreHelper = ProjectFaceRestoreHelper
    try:
        restorer = GFPGANer(
            model_path=weights,
            upscale=1,
            arch="clean",
            channel_multiplier=2,
            device=get_device(),
        )
    finally:
        gfpgan_utils.FaceRestoreHelper = original_face_helper

    _cache["gfpgan"] = restorer
    return restorer


def load_all_models():
    print("Loading AI models...")
    try:
        load_realesrgan(scale=4)
        print("  OK   Real-ESRGAN x4")
        load_realesrgan(scale=2)
        print("  OK   Real-ESRGAN x2")
        load_gfpgan()
        print("  OK   GFPGAN v1.4")
        print("All models loaded.\n")
    except Exception as exc:
        print(f"  WARN Model load error: {exc}\n  Run ai-models/download_models.py first.")
