# Setup Guide
# Setup Guide

## Requirements
- Python 3.10+
- Node.js 18+
- 4GB RAM minimum (8GB recommended for 4x upscaling)
- GPU optional (CUDA supported)

## Step-by-Step

### 1. Clone & install
```bash
git clone https://github.com/yourname/ai-image-enhancer
cd ai-image-enhancer
```

### 2. Download models
```bash
cd ai-models
python download_models.py
```

### 3. Backend setup
```bash
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
cp ../.env.example .env
uvicorn main:app --reload --port 8000
```

### 4. Frontend setup
```bash
cd frontend
npm install
cp ../.env.example .env.local
npm run dev
```

Visit http://localhost:3000