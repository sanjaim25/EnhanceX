# LuminAI — AI Image Enhancer

AI-powered image enhancement using Real-ESRGAN and GFPGAN.

## Features
- 2x / 4x AI Upscaling (Real-ESRGAN)
- Face Restoration (GFPGAN)
- Noise Removal, Sharpening, Color Enhancement
- Anime Mode
- Before/After Slider
- Drag & Drop Upload

## Quick Start

### 1. Download AI Models
```bash
cd ai-models
python download_models.py
```

### 2. Start Backend
```bash
cd backend
python -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

### 3. Start Frontend
```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:3000

## Tech Stack
- **Frontend**: Next.js 14, TypeScript, Tailwind CSS, Framer Motion
- **Backend**: FastAPI, Python 3.10+
- **AI**: Real-ESRGAN, GFPGAN, PyTorch, OpenCV