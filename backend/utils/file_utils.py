# Temp file cleanup, naming
import os, uuid, time, glob

UPLOAD_DIR = os.getenv("UPLOAD_DIR", "uploads")
OUTPUT_DIR = os.getenv("OUTPUT_DIR", "outputs")
CLEANUP_MINUTES = int(os.getenv("CLEANUP_AFTER_MINUTES", 30))

def unique_filename(ext="png") -> str:
    return f"{uuid.uuid4().hex}.{ext}"

def upload_path(filename: str) -> str:
    return os.path.join(UPLOAD_DIR, filename)

def output_path(filename: str) -> str:
    return os.path.join(OUTPUT_DIR, filename)

def cleanup_old_files():
    """Delete files older than CLEANUP_MINUTES from uploads and outputs."""
    cutoff = time.time() - CLEANUP_MINUTES * 60
    for folder in [UPLOAD_DIR, OUTPUT_DIR]:
        for f in glob.glob(os.path.join(folder, "*")):
            if os.path.isfile(f) and os.path.getmtime(f) < cutoff:
                os.remove(f)