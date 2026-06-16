# Detect face / anime / blur
import cv2
import numpy as np

def detect_faces(img: np.ndarray) -> bool:
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    cascade = cv2.CascadeClassifier(cv2.data.haarcascades + "haarcascade_frontalface_default.xml")
    faces = cascade.detectMultiScale(gray, scaleFactor=1.1, minNeighbors=5, minSize=(30, 30))
    return len(faces) > 0

def detect_blur(img: np.ndarray) -> float:
    """Returns blur score 0–1. Higher = more blurry."""
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    variance = cv2.Laplacian(gray, cv2.CV_64F).var()
    score = max(0.0, min(1.0, 1.0 - variance / 500.0))
    return round(score, 3)

def detect_anime(img: np.ndarray) -> bool:
    """Heuristic: anime images have fewer unique colors and higher saturation."""
    hsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV)
    mean_sat = hsv[:, :, 1].mean()
    resized = cv2.resize(img, (64, 64))
    unique_colors = len(np.unique(resized.reshape(-1, 3), axis=0))
    return mean_sat > 120 and unique_colors < 1800