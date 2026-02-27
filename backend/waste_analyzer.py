"""
waste_analyzer.py
-----------------
Analyzes waste images using Featherless AI (LLaVA Vision Language Model).
Identifies primary material, hidden liners/composite layers, and waste category.

Requirements:
    pip install requests Pillow python-dotenv

Environment Variables:
    FEATHERLESS_API_KEY — your Featherless AI API key
"""

import os
import base64
import json
import logging
from pathlib import Path
from io import BytesIO
from typing import Union

import requests
from PIL import Image
from dotenv import load_dotenv

load_dotenv()

# ── Logging ───────────────────────────────────────────────────────────────────

logging.basicConfig(level=logging.INFO, format="%(levelname)s | %(message)s")
logger = logging.getLogger(__name__)

# ── Config ────────────────────────────────────────────────────────────────────

FEATHERLESS_API_URL = "https://api.featherless.ai/v1/chat/completions"
FEATHERLESS_API_KEY = os.getenv("FEATHERLESS_API_KEY")
LLAVA_MODEL         = "mistralai/Pixtral-12B-2409"   # LLaVA-compatible vision model on Featherless

MAX_IMAGE_SIZE      = (1024, 1024)   # resize large images before sending
JPEG_QUALITY        = 85
REQUEST_TIMEOUT     = 60             # seconds

# ── Prompt ────────────────────────────────────────────────────────────────────

SYSTEM_PROMPT = """You are an expert waste classification AI assistant.
Your job is to analyze images of waste items and return precise, structured JSON.
Always respond with ONLY valid JSON — no markdown, no explanations, no extra text."""

USER_PROMPT = """Analyze this waste item image carefully and return a JSON object with exactly this structure:

{
  "primary_material": {
    "name": "<material name, e.g. Plastic, Glass, Metal, Paper, Organic, Textile, Electronic>",
    "subtype": "<specific subtype, e.g. PET Bottle, Borosilicate Glass, Aluminium Can>",
    "confidence": "<High | Medium | Low>"
  },
  "composite_layers": {
    "has_hidden_liners": <true | false>,
    "layers": [
      {
        "layer": "<layer name, e.g. Inner Plastic Lining, Foil Coating, Wax Layer>",
        "material": "<material type>",
        "separable": <true | false>
      }
    ],
    "notes": "<any observations about composite structure or leave empty string>"
  },
  "waste_category": {
    "category": "<Wet | Dry | Hazardous>",
    "sub_category": "<e.g. Food Waste, Recyclable, E-Waste, Bio-Medical, Chemical>",
    "reason": "<one sentence explaining why this category was assigned>"
  },
  "disposal_guidance": "<one sentence on how to dispose of this item properly>",
  "recyclable": <true | false>
}

Be thorough. If you detect composite layers (e.g. a paper cup with plastic lining), list each layer separately.
If no composite layers are detected, return an empty array for layers."""

# ── Image Utilities ───────────────────────────────────────────────────────────

def load_and_encode_image(image_source: Union[str, Path, bytes]) -> tuple[str, str]:
    """
    Load an image from a file path or raw bytes, resize if needed,
    and return a base64-encoded JPEG string along with its media type.

    Args:
        image_source: File path (str/Path) or raw image bytes.

    Returns:
        Tuple of (base64_string, media_type)
    """
    if isinstance(image_source, (str, Path)):
        path = Path(image_source)
        if not path.exists():
            raise FileNotFoundError(f"Image file not found: {path}")
        with Image.open(path) as img:
            return _encode_pil_image(img)

    elif isinstance(image_source, bytes):
        with Image.open(BytesIO(image_source)) as img:
            return _encode_pil_image(img)

    else:
        raise TypeError(f"Unsupported image_source type: {type(image_source)}")


def _encode_pil_image(img: Image.Image) -> tuple[str, str]:
    """Convert a PIL image to a resized base64 JPEG."""
    # Convert to RGB (handles RGBA, palette modes, etc.)
    if img.mode != "RGB":
        img = img.convert("RGB")

    # Resize if larger than MAX_IMAGE_SIZE (preserves aspect ratio)
    img.thumbnail(MAX_IMAGE_SIZE, Image.LANCZOS)

    buffer = BytesIO()
    img.save(buffer, format="JPEG", quality=JPEG_QUALITY, optimize=True)
    encoded = base64.b64encode(buffer.getvalue()).decode("utf-8")
    return encoded, "image/jpeg"

# ── Core Analyzer ─────────────────────────────────────────────────────────────

def analyze_waste_image(
    image_source: Union[str, Path, bytes],
    api_key: str = None,
    model: str = LLAVA_MODEL,
) -> dict:
    """
    Send an image to Featherless AI (LLaVA) and return structured waste analysis.

    Args:
        image_source : File path (str/Path) or raw image bytes.
        api_key      : Featherless API key. Falls back to FEATHERLESS_API_KEY env var.
        model        : Model identifier on Featherless (must support vision).

    Returns:
        dict with keys: primary_material, composite_layers, waste_category,
                        disposal_guidance, recyclable, _meta

    Raises:
        ValueError  : If API key is missing or response JSON is malformed.
        requests.HTTPError : On non-2xx API responses.
    """
    # ── Validate API key ──────────────────────────────────────────────────────
    resolved_key = api_key or FEATHERLESS_API_KEY
    if not resolved_key:
        raise ValueError(
            "Featherless API key not found. "
            "Set FEATHERLESS_API_KEY environment variable or pass api_key= argument."
        )

    # ── Encode image ──────────────────────────────────────────────────────────
    logger.info("Encoding image...")
    b64_image, media_type = load_and_encode_image(image_source)
    logger.info(f"Image encoded — size: {len(b64_image) // 1024} KB (base64)")

    # ── Build request payload ─────────────────────────────────────────────────
    payload = {
        "model": model,
        "messages": [
            {
                "role": "system",
                "content": SYSTEM_PROMPT,
            },
            {
                "role": "user",
                "content": [
                    {
                        "type": "image_url",
                        "image_url": {
                            "url": f"data:{media_type};base64,{b64_image}",
                            "detail": "high",
                        },
                    },
                    {
                        "type": "text",
                        "text": USER_PROMPT,
                    },
                ],
            },
        ],
        "max_tokens": 1024,
        "temperature": 0.1,   # low temp for deterministic structured output
    }

    headers = {
        "Authorization": f"Bearer {resolved_key}",
        "Content-Type": "application/json",
    }

    # ── Call API ──────────────────────────────────────────────────────────────
    logger.info(f"Sending request to Featherless AI | model: {model}")
    response = requests.post(
        FEATHERLESS_API_URL,
        headers=headers,
        json=payload,
        timeout=REQUEST_TIMEOUT,
    )
    response.raise_for_status()

    # ── Parse response ────────────────────────────────────────────────────────
    raw_content = response.json()["choices"][0]["message"]["content"].strip()
    logger.info("Response received. Parsing JSON...")

    # Strip markdown code fences if model wraps output anyway
    if raw_content.startswith("```"):
        raw_content = raw_content.split("```")[1]
        if raw_content.startswith("json"):
            raw_content = raw_content[4:]
        raw_content = raw_content.strip()

    try:
        result = json.loads(raw_content)
    except json.JSONDecodeError as e:
        raise ValueError(
            f"Model returned non-JSON output.\n"
            f"Parse error: {e}\n"
            f"Raw content:\n{raw_content}"
        )

    # ── Attach metadata ───────────────────────────────────────────────────────
    usage = response.json().get("usage", {})
    result["_meta"] = {
        "model": model,
        "prompt_tokens": usage.get("prompt_tokens"),
        "completion_tokens": usage.get("completion_tokens"),
        "total_tokens": usage.get("total_tokens"),
    }

    logger.info("Analysis complete.")
    return result


# ── Convenience wrapper ───────────────────────────────────────────────────────

def analyze_waste_from_path(image_path: str) -> dict:
    """Thin wrapper — analyze a waste image from a file path."""
    return analyze_waste_image(image_source=image_path)


def analyze_waste_from_bytes(image_bytes: bytes) -> dict:
    """Thin wrapper — analyze a waste image from raw bytes (e.g. from FastAPI upload)."""
    return analyze_waste_image(image_source=image_bytes)


# ── CLI / Demo ────────────────────────────────────────────────────────────────

if __name__ == "__main__":
    import sys

    if len(sys.argv) < 2:
        print("Usage: python waste_analyzer.py <image_path>")
        print("Example: python waste_analyzer.py sample_waste.jpg")
        sys.exit(1)

    image_path = sys.argv[1]
    print(f"\n🔍 Analyzing: {image_path}\n")

    try:
        result = analyze_waste_from_path(image_path)
        print(json.dumps(result, indent=2))
    except FileNotFoundError as e:
        print(f"❌ File error: {e}")
        sys.exit(1)
    except ValueError as e:
        print(f"❌ API/Parse error: {e}")
        sys.exit(1)
    except requests.HTTPError as e:
        print(f"❌ HTTP error: {e.response.status_code} — {e.response.text}")
        sys.exit(1)
