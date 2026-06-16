# API Documentation
# API Reference

Base URL: `http://localhost:8000`

## POST /enhance
Enhance an uploaded image.

**Request** — `multipart/form-data`
| Field | Type | Required | Description |
|---|---|---|---|
| file | File | ✓ | PNG / JPG / WEBP, max 25MB |
| scale | string | ✓ | `1x`, `2x`, `4x`, `hd` |
| upscale | boolean | | Enable Real-ESRGAN |
| face_restore | boolean | | Enable GFPGAN |
| denoise | boolean | | Enable denoising |
| sharpen | boolean | | Enable sharpening |
| color_enhance | boolean | | Enable color boost |
| anime_mode | boolean | | Use anime model |

**Response** — `application/json`
```json
{
  "output_url": "/outputs/uuid_enhanced.png",
  "original_size": ,
  "enhanced_size": ,
  "scale": "2x",
  "processing_time_ms": 1432,
  "psnr_gain": 8.3
}
```

## GET /health
Returns `{ "status": "ok", "models_loaded": true }`

## POST /detect
Auto-detect best enhancement mode for an image.
Returns `{ "has_face": true, "is_anime": false, "blur_score": 0.72 }`