import os
import uuid
import shutil
from datetime import datetime
from pathlib import Path

from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from PIL import Image
from waste_analyzer import analyze_waste_from_bytes
# ── Config ────────────────────────────────────────────────────────────────────

UPLOAD_DIR = Path("uploads")
UPLOAD_DIR.mkdir(exist_ok=True)

ALLOWED_TYPES = {"image/jpeg", "image/png", "image/webp", "image/gif"}
MAX_FILE_SIZE_MB = 10

# ── App ───────────────────────────────────────────────────────────────────────

app = FastAPI(
    title="Image Analyzer API",
    description="Accepts image uploads, saves them, and returns image metadata.",
    version="1.0.0",
)

# Allow requests from your local frontend (http.server or any origin during dev)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # tighten this in production
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── Routes ────────────────────────────────────────────────────────────────────

@app.get("/")
def root():
    return {"status": "ok", "message": "Image Analyzer API is running."}


@app.post("/analyze")
async def analyze_image(image: UploadFile = File(...)):
    """
    Accepts a multipart image upload, saves it to disk,
    and returns a JSON confirmation with image metadata.
    """

    # 1. Validate content type
    if image.content_type not in ALLOWED_TYPES:
        raise HTTPException(
            status_code=415,
            detail=f"Unsupported file type '{image.content_type}'. Allowed: {ALLOWED_TYPES}",
        )

    # 2. Read file bytes
    contents = await image.read()

    # 3. Validate file size
    size_mb = len(contents) / (1024 * 1024)
    if size_mb > MAX_FILE_SIZE_MB:
        raise HTTPException(
            status_code=413,
            detail=f"File too large ({size_mb:.2f} MB). Max allowed: {MAX_FILE_SIZE_MB} MB.",
        )

    # 4. Generate a unique filename and save to disk
    ext = Path(image.filename).suffix or ".jpg"
    unique_name = f"{uuid.uuid4().hex}{ext}"
    save_path = UPLOAD_DIR / unique_name

    with open(save_path, "wb") as f:
        f.write(contents)

    # 5. Use Pillow to extract image metadata
    try:
        with Image.open(save_path) as img:
            width, height = img.size
            mode = img.mode
            format_ = img.format
    except Exception:
        save_path.unlink(missing_ok=True)  # clean up bad file
        raise HTTPException(status_code=422, detail="Uploaded file is not a valid image.")

    # 6. Return confirmation + metadata
    return {
        "status": "success",
        "message": "Image received and saved successfully.",
        "file": {
            "original_name": image.filename,
            "saved_as": unique_name,
            "path": str(save_path),
            "size_bytes": len(contents),
            "size_mb": round(size_mb, 3),
            "content_type": image.content_type,
        },
        "image": {
            "width": width,
            "height": height,
            "mode": mode,
            "format": format_,
        },
        "received_at": datetime.utcnow().isoformat() + "Z",
    
    }


@app.get("/uploads")
def list_uploads():
    """List all saved uploaded images."""
    files = []
    for f in sorted(UPLOAD_DIR.iterdir()):
        if f.is_file():
            files.append({
                "filename": f.name,
                "size_bytes": f.stat().st_size,
                "modified_at": datetime.utcfromtimestamp(f.stat().st_mtime).isoformat() + "Z",
            })
    return {"total": len(files), "uploads": files}
