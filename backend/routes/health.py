# GET /health — status check
from fastapi import APIRouter
from models.loader import _cache

router = APIRouter()

@router.get("/health")
def health():
    return {
        "status": "ok",
        "models_loaded": len(_cache) > 0,
        "loaded_models": list(_cache.keys()),
    }