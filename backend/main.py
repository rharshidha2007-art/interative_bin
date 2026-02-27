<<<<<<< HEAD
"""
Interactive Bin — Backend API (FastAPI) v1.0
=============================================
POST /analyze     — Image → Featherless AI + sustainability data
POST /voice       — ElevenLabs voice generation
GET  /session     — Session totals
POST /session/reset
GET  /recyclers   — Recycling companies
POST /notify      — Notify recycler (mock)
"""
import os, uuid, base64, json, time, logging
from pathlib import Path
from io import BytesIO
from datetime import datetime
from dataclasses import dataclass, field
from typing import Optional
import requests
from fastapi import FastAPI, File, UploadFile, HTTPException, Body
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from PIL import Image
from dotenv import load_dotenv

load_dotenv()
logging.basicConfig(level=logging.INFO, format="%(levelname)s | %(message)s")
logger = logging.getLogger(__name__)

UPLOAD_DIR = Path("uploads"); UPLOAD_DIR.mkdir(exist_ok=True)
ALLOWED_TYPES = {"image/jpeg","image/png","image/webp","image/gif"}
FEATHERLESS_URL = "https://api.featherless.ai/v1/chat/completions"
FEATHERLESS_KEY = os.getenv("FEATHERLESS_API_KEY","")
ELEVENLABS_KEY  = os.getenv("ELEVENLABS_API_KEY","")
ELEVENLABS_VOICE = os.getenv("ELEVENLABS_VOICE_ID","21m00Tcm4TlvDq8ikWAM")
LLAVA_MODEL = "mistralai/Pixtral-12B-2409"

BIN_MAP = {
    "Wet":       {"color":"Green",  "hex":"#22c55e","label":"Organic / Wet Waste",    "instruction":"Place in the GREEN bin for composting or biogas processing."},
    "Dry":       {"color":"Blue",   "hex":"#3b82f6","label":"Recyclable / Dry Waste", "instruction":"Place in the BLUE bin for recycling."},
    "Hazardous": {"color":"Red",    "hex":"#ef4444","label":"Hazardous Waste",         "instruction":"Place in the RED bin at a certified hazardous waste facility."},
    "General":   {"color":"Black",  "hex":"#6b7280","label":"General Waste",           "instruction":"Place in the BLACK general waste bin."},
}

CARBON_TABLE = {
    "PET Bottle":180,"HDPE Bottle":170,"Plastic Bag":10,"Plastic Container":150,"Plastic Cup":30,
    "Newspaper":90,"Cardboard Box":210,"Paper Cup":20,"Office Paper":130,"Magazine":80,
    "Glass Bottle":315,"Glass Jar":280,"Aluminium Can":920,"Steel Can":630,"Tin Foil":400,
    "Food Waste":50,"Fruit Peel":40,"Vegetable Scraps":45,"Coffee Grounds":30,
    "Mobile Phone":3500,"Laptop":9000,"Battery":200,"CFL Bulb":100,
    "Cotton T-Shirt":700,"Denim Jeans":1500,"Tetra Pak":85,
}
CAT_FALLBACK = {"Plastic":100,"Paper":90,"Glass":280,"Metal":600,"Organic":45,"Textile":500,"Electronic":2000,"Composite":50,"Hazardous":0}

RECYCLERS = [
    {"id":1,"name":"EcoRecycle India","type":"Plastic & Metal","city":"Coimbatore","phone":"+91-422-123456","email":"info@ecorecycle.in","certified":True,"logo":"♻️","materials":["Plastic","Metal"]},
    {"id":2,"name":"GreenEarth NGO","type":"E-Waste","city":"Chennai","phone":"+91-44-987654","email":"contact@greenearth.org","certified":True,"logo":"🌿","materials":["Electronic","Hazardous"]},
    {"id":3,"name":"PaperCycle Co.","type":"Paper & Cardboard","city":"Bangalore","phone":"+91-80-456789","email":"hello@papercycle.co","certified":False,"logo":"📄","materials":["Paper","Cardboard"]},
    {"id":4,"name":"HazWaste Solutions","type":"Hazardous & Bio-Medical","city":"Mumbai","phone":"+91-22-321654","email":"ops@hazwaste.in","certified":True,"logo":"⚠️","materials":["Hazardous","Electronic"]},
    {"id":5,"name":"OrganicLoop","type":"Organic & Wet Waste","city":"Coimbatore","phone":"+91-422-654321","email":"hello@organicloop.in","certified":True,"logo":"🌱","materials":["Organic","Food"]},
]

BADGES = [
    {"id":"first_scan","label":"First Scan","icon":"🔍","req_items":1},
    {"id":"eco_5","label":"Eco Warrior","icon":"🌱","req_items":5},
    {"id":"eco_10","label":"Green Champion","icon":"🏆","req_items":10},
    {"id":"carbon_1k","label":"Carbon Crusher","icon":"💚","req_carbon":1000},
    {"id":"carbon_5k","label":"Planet Protector","icon":"🌍","req_carbon":5000},
]

@dataclass
class Session:
    carbon_g: float = 0.0
    items: int = 0
    eco_score: int = 0
    streak: int = 1
    badges: list = field(default_factory=list)
    log: list = field(default_factory=list)
    started: str = field(default_factory=lambda: datetime.utcnow().isoformat()+"Z")

_s = Session()

def check_badges(s):
    earned = {b["id"] for b in s.badges}
    for b in BADGES:
        if b["id"] in earned: continue
        if "req_items" in b and s.items >= b["req_items"]:
            s.badges.append({"id":b["id"],"label":b["label"],"icon":b["icon"],"earned_at":datetime.utcnow().isoformat()+"Z"})
        if "req_carbon" in b and s.carbon_g >= b["req_carbon"]:
            s.badges.append({"id":b["id"],"label":b["label"],"icon":b["icon"],"earned_at":datetime.utcnow().isoformat()+"Z"})

def carbon_equiv(g):
    kg=g/1000
    return [
        {"icon":"📱","text":f"Phone charged {max(1,int(g/5))} times"},
        {"icon":"🚗","text":f"Car {round(max(0.01,kg)/0.21,1)} km less"},
        {"icon":"🌳","text":f"{max(1,round(kg/0.06,0)):.0f} tree-hours absorbed"},
        {"icon":"💡","text":f"Fan running {max(1,int(g/0.8))} min saved"},
    ]

def get_carbon(name,cat=""):
    for k,v in CARBON_TABLE.items():
        if k.lower()==name.strip().lower(): return float(v)
    for k,v in CARBON_TABLE.items():
        if name.strip().lower() in k.lower(): return float(v)
    for k,v in CAT_FALLBACK.items():
        if k.lower()==cat.strip().lower(): return float(v)
    return 50.0

def encode_img(b):
    with Image.open(BytesIO(b)) as img:
        if img.mode!="RGB": img=img.convert("RGB")
        img.thumbnail((1024,1024),Image.LANCZOS)
        buf=BytesIO(); img.save(buf,format="JPEG",quality=85,optimize=True)
        return base64.b64encode(buf.getvalue()).decode()

def img_info(b):
    with Image.open(BytesIO(b)) as img:
        return {"width":img.size[0],"height":img.size[1],"mode":img.mode,"format":img.format}

SYS = "You are an expert waste classification AI. Return ONLY valid JSON, no markdown."
PROMPT = '''Analyze this waste item and return exactly this JSON:
{
  "item_name": "<what the item is>",
  "primary_material": {"name":"<Plastic|Glass|Metal|Paper|Organic|Textile|Electronic|Composite>","subtype":"<specific subtype>","confidence":"<High|Medium|Low>","confidence_pct":<0-100>},
  "composite_layers": {"has_layers":<bool>,"layers":[{"name":"<layer>","material":"<mat>","separable":<bool>}],"notes":"<or empty>"},
  "waste_category": {"category":"<Wet|Dry|Hazardous|General>","sub_category":"<subcategory>","reason":"<one sentence>"},
  "harm_explanation": "<2-3 sentences on environmental harm>",
  "disposal_disadvantages": "<2-3 sentences on wrong bin consequences>",
  "sustainability_fact": "<interesting fact about this material>",
  "reuse_ideas": ["<idea1>","<idea2>","<idea3>"],
  "disposal_guidance": "<one clear sentence>",
  "recyclable": <bool>,
  "hazard_level": "<None|Low|Medium|High>"
}'''

def call_ai(b):
    if not FEATHERLESS_KEY:
        return {"item_name":"Plastic Water Bottle","primary_material":{"name":"Plastic","subtype":"PET Bottle","confidence":"High","confidence_pct":92},"composite_layers":{"has_layers":False,"layers":[],"notes":""},"waste_category":{"category":"Dry","sub_category":"Recyclable","reason":"PET plastic is widely recyclable."},"harm_explanation":"PET plastic takes 400+ years to decompose. It leaches chemicals into soil and water threatening ecosystems.","disposal_disadvantages":"If landfilled it releases microplastics. Incineration emits toxic dioxins.","sustainability_fact":"Recycling one PET bottle saves energy to power a lightbulb for 3 hours.","reuse_ideas":["Plant watering bottle","Bird feeder","Dry goods storage"],"disposal_guidance":"Rinse and place in the Blue recycling bin.","recyclable":True,"hazard_level":"Low","_latency_ms":0,"_model":"demo-mode"}
    b64=encode_img(b)
    payload={"model":LLAVA_MODEL,"messages":[{"role":"system","content":SYS},{"role":"user","content":[{"type":"image_url","image_url":{"url":f"data:image/jpeg;base64,{b64}","detail":"high"}},{"type":"text","text":PROMPT}]}],"max_tokens":1500,"temperature":0.1}
    hdrs={"Authorization":f"Bearer {FEATHERLESS_KEY}","Content-Type":"application/json"}
    t0=time.time()
    try:
        r=requests.post(FEATHERLESS_URL,headers=hdrs,json=payload,timeout=60); r.raise_for_status()
    except requests.Timeout: raise HTTPException(504,"AI timed out.")
    except requests.HTTPError as e: raise HTTPException(502,f"AI error {e.response.status_code}")
    latency=int((time.time()-t0)*1000)
    raw=r.json()["choices"][0]["message"]["content"].strip()
    if raw.startswith("```"):
        raw=raw.split("```")[1]
        if raw.startswith("json"): raw=raw[4:]
        raw=raw.strip()
    try: result=json.loads(raw)
    except: raise HTTPException(502,f"Invalid JSON from AI: {raw[:200]}")
    result["_latency_ms"]=latency; result["_model"]=LLAVA_MODEL
    return result

app=FastAPI(title="Interactive Bin API",version="1.0.0")
app.add_middleware(CORSMiddleware,allow_origins=["*"],allow_methods=["*"],allow_headers=["*"])

@app.get("/")
def root(): return {"status":"ok","message":"Interactive Bin API v1.0"}

@app.post("/analyze")
async def analyze(image: UploadFile=File(...)):
    if image.content_type not in ALLOWED_TYPES: raise HTTPException(415,"Unsupported image type.")
    contents=await image.read()
    if len(contents)/(1024*1024)>10: raise HTTPException(413,"File too large.")
    ext=Path(image.filename).suffix or ".jpg"
    fname=f"{uuid.uuid4().hex}{ext}"
    (UPLOAD_DIR/fname).write_bytes(contents)
    try: info=img_info(contents)
    except: raise HTTPException(422,"Invalid image file.")
    ai=call_ai(contents)
    wcat=ai["waste_category"]["category"]
    bin_info=BIN_MAP.get(wcat,BIN_MAP["General"])
    cg=get_carbon(ai["primary_material"]["subtype"],ai["primary_material"]["name"])
    global _s
    _s.carbon_g+=cg; _s.items+=1; _s.eco_score+=max(10,int(cg/10))
    check_badges(_s)
    _s.log.append({"item":ai.get("item_name","item"),"carbon_g":cg,"bin":bin_info["color"],"ts":datetime.utcnow().isoformat()+"Z"})
    matched=[r for r in RECYCLERS if ai["primary_material"]["name"] in r["materials"] or wcat in r["materials"]]
    return {
        "status":"success","file":{"saved_as":fname,"size_bytes":len(contents)},"image":info,
        "analysis":ai,
        "sustainability":{
            "bin":bin_info,
            "carbon":{"saved_g":cg,"saved_kg":round(cg/1000,4),"equivalents":carbon_equiv(cg)},
            "session":{"total_carbon_g":round(_s.carbon_g,2),"total_carbon_kg":round(_s.carbon_g/1000,4),"total_items":_s.items,"eco_score":_s.eco_score,"streak":_s.streak,"badges":_s.badges,"equivalents":carbon_equiv(_s.carbon_g)}
        },
        "recyclers": matched[:3] or RECYCLERS[:2],
        "received_at":datetime.utcnow().isoformat()+"Z"
    }

@app.post("/voice")
async def voice(payload: dict=Body(...)):
    text=payload.get("text","")
    if not text: raise HTTPException(400,"No text.")
    if not ELEVENLABS_KEY: raise HTTPException(503,"ElevenLabs not configured.")
    url=f"https://api.elevenlabs.io/v1/text-to-speech/{ELEVENLABS_VOICE}/stream"
    r=requests.post(url,headers={"xi-api-key":ELEVENLABS_KEY,"Content-Type":"application/json"},json={"text":text,"model_id":"eleven_turbo_v2_5","voice_settings":{"stability":0.5,"similarity_boost":0.8}},stream=True,timeout=30)
    if not r.ok: raise HTTPException(502,f"ElevenLabs {r.status_code}")
    return StreamingResponse(r.iter_content(1024),media_type="audio/mpeg")

@app.get("/session")
def session():
    return {"total_carbon_g":round(_s.carbon_g,2),"total_carbon_kg":round(_s.carbon_g/1000,4),"total_items":_s.items,"eco_score":_s.eco_score,"streak":_s.streak,"badges":_s.badges,"log":_s.log,"started_at":_s.started,"equivalents":carbon_equiv(_s.carbon_g)}

@app.post("/session/reset")
def reset(): global _s; _s=Session(); return {"status":"reset","started_at":_s.started}

@app.get("/recyclers")
def recyclers(category:str=""): return {"recyclers":[r for r in RECYCLERS if not category or category.lower() in r["type"].lower()] or RECYCLERS}

@app.post("/notify")
async def notify(payload:dict=Body(...)): return {"status":"sent","message":f"Notification sent to {payload.get('company','recycler')}.","ticket_id":uuid.uuid4().hex[:8].upper(),"sent_at":datetime.utcnow().isoformat()+"Z"}
=======
import os
import uuid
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
    title="Ecodel Waste Analyzer API",
    description="Accepts image uploads, runs AI waste analysis, and returns structured results.",
    version="2.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # tighten this in production
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── Routes ────────────────────────────────────────────────────────────────────

@app.get("/")
def root():
    return {"status": "ok", "message": "Ecodel Waste Analyzer API is running."}


@app.post("/analyze")
async def analyze_image(image: UploadFile = File(...)):
    """
    Accepts a multipart image upload, runs AI waste analysis,
    and returns structured JSON with material, category, and disposal info.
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

    # 4. Save image to disk
    ext = Path(image.filename).suffix or ".jpg"
    unique_name = f"{uuid.uuid4().hex}{ext}"
    save_path = UPLOAD_DIR / unique_name

    with open(save_path, "wb") as f:
        f.write(contents)

    # 5. Extract image metadata with Pillow
    try:
        with Image.open(save_path) as img:
            width, height = img.size
            mode = img.mode
            format_ = img.format
    except Exception:
        save_path.unlink(missing_ok=True)
        raise HTTPException(status_code=422, detail="Uploaded file is not a valid image.")

    # 6. ── Run AI waste analysis ──────────────────────────────────────────────
    try:
        analysis = analyze_waste_from_bytes(contents)
    except Exception as e:
        # Clean up saved file if analysis fails
        save_path.unlink(missing_ok=True)
        raise HTTPException(
            status_code=500,
            detail=f"Waste analysis failed: {str(e)}"
        )

    # 7. Build sustainability info from analysis result
    category = analysis.get("waste_category", {}).get("category", "Dry")
    recyclable = analysis.get("recyclable", False)
    item_name = analysis.get("primary_material", {}).get("subtype") \
                or analysis.get("primary_material", {}).get("name", "Unknown Item")

    # Bin color based on category
    bin_map = {
        "Wet":       {"color": "Green",  "hex": "#22c55e", "label": "Organic / Wet Waste",    "instruction": "Place in the GREEN bin for composting."},
        "Dry":       {"color": "Blue",   "hex": "#3b82f6", "label": "Recyclable / Dry Waste", "instruction": "Place in the BLUE bin for recycling."},
        "Hazardous": {"color": "Red",    "hex": "#ef4444", "label": "Hazardous Waste",         "instruction": "Take to a certified hazardous waste facility."},
    }
    bin_info = bin_map.get(category, bin_map["Dry"])

    # Carbon saved estimate
    carbon_g = 180 if recyclable else 40
    carbon_kg = round(carbon_g / 1000, 3)

    # 8. Return full structured response matching frontend expectations
    return {
        "status": "success",
        "file": {
            "saved_as": unique_name,
            "size_bytes": len(contents),
        },
        "image": {
            "width": width,
            "height": height,
            "mode": mode,
            "format": format_,
        },
        "analysis": {
            "item_name": item_name,
            "primary_material": analysis.get("primary_material", {}),
            "composite_layers": analysis.get("composite_layers", {}),
            "waste_category": analysis.get("waste_category", {}),
            "harm_explanation": f"{item_name} contributes to environmental pollution if not disposed correctly.",
            "disposal_disadvantages": "Improper disposal leads to soil and water contamination.",
            "sustainability_fact": f"Proper disposal of {item_name} helps reduce landfill waste.",
            "reuse_ideas": [],
            "disposal_guidance": analysis.get("disposal_guidance", bin_info["instruction"]),
            "recyclable": recyclable,
            "hazard_level": "High" if category == "Hazardous" else "Low",
            "_latency_ms": 0,
            "_model": analysis.get("_meta", {}).get("model", "unknown"),
        },
        "sustainability": {
            "bin": bin_info,
            "carbon": {
                "saved_g": carbon_g,
                "saved_kg": carbon_kg,
                "equivalents": [
                    {"icon": "📱", "text": f"Phone charged {carbon_g // 5} times"},
                    {"icon": "🚗", "text": f"Car {round(carbon_kg * 5, 1)} km less"},
                    {"icon": "🌳", "text": f"{carbon_g // 60} tree-hours absorbed"},
                    {"icon": "💡", "text": f"Fan {carbon_g * 1.25:.0f} min saved"},
                ]
            },
            "session": {
                "total_carbon_g": carbon_g,
                "total_carbon_kg": carbon_kg,
                "total_items": 1,
                "eco_score": 80 if recyclable else 50,
                "streak": 1,
                "badges": [],
                "equivalents": []
            }
        },
        "recyclers": [],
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
>>>>>>> 3879e0d (kinda proto?)
