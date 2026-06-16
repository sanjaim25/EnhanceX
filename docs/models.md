# Models Documentation
# AI Models

## Real-ESRGAN
- **Source**: https://github.com/xinntao/Real-ESRGAN
- **License**: BSD 3-Clause
- **Models used**: x2plus, x4plus, x4plus_anime_6B
- **Purpose**: General image super-resolution

## GFPGAN
- **Source**: https://github.com/TencentARC/GFPGAN
- **License**: Apache 2.0
- **Model used**: GFPGANv1.4
- **Purpose**: Blind face restoration

## Usage Notes
- Models are loaded once at startup and cached in memory
- CPU inference is supported but slow (~5–15s per image)
- GPU (CUDA) recommended for production use (<2s per image)