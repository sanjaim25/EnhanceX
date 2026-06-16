# LuminAI — AI Image Enhancer

![LuminAI Banner](./frontend/public/hero-showcase.png)

LuminAI is a powerful, AI-driven image enhancement platform. It leverages state-of-the-art models like Real-ESRGAN and GFPGAN to upscale images, restore faces, and significantly improve image quality.

## ✨ Features

- **High-Resolution Upscaling**: 2x and 4x AI Upscaling using Real-ESRGAN.
- **Advanced Face Restoration**: Fix blurry faces and improve facial details using GFPGAN.
- **Image Refinements**: Noise removal, intelligent sharpening, and color enhancement.
- **Interactive UI**: Drag-and-drop file upload, real-time progress indicators, and an interactive before/after slider.

---

## 🛠 Tech Stack

### Frontend
- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion

### Backend
- **Framework**: FastAPI
- **Language**: Python 3.10+
- **AI/ML**: PyTorch, OpenCV, Real-ESRGAN, GFPGAN

---

## 🚀 Quick Start Guide

### 1. Download AI Models
Before starting the backend, you must download the pre-trained weights for the AI models.
```bash
cd ai-models
python download_models.py
```

### 2. Start the Backend Server
The backend requires Python and various machine learning libraries. It's highly recommended to use a virtual environment.

```bash
cd backend
python -m venv venv

# Activate Virtual Environment
# Windows:
venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

# Install Dependencies
pip install -r requirements.txt

# Run the FastAPI Server
uvicorn main:app --reload --port 8000
```
*The backend will run at `http://localhost:8000` and serves the AI enhancement endpoints.*

### 3. Start the Frontend App
Open a new terminal window to start the Next.js development server.

```bash
cd frontend
npm install
npm run dev
```
*The frontend will run at `http://localhost:3000`.*

---

## 📂 Project Structure

```text
EnhanceX/
├── ai-models/       # Scripts to download AI models
├── backend/         # FastAPI backend server
│   ├── gfpgan/      # GFPGAN face restoration module
│   ├── models/      # Real-ESRGAN module
│   ├── routes/      # API endpoint definitions
│   └── services/    # Business logic and image processing
├── docs/            # Additional API and setup documentation
└── frontend/        # Next.js frontend application
    ├── app/         # Next.js App Router pages
    ├── components/  # Reusable React components
    ├── hooks/       # Custom React hooks
    └── public/      # Static assets
```

---

## 📝 License
This project is for educational and experimental purposes using open-source models. Ensure you adhere to the licensing of the respective AI models (Real-ESRGAN and GFPGAN) if using commercially.