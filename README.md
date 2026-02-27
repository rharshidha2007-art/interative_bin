<<<<<<< HEAD
"# interactive-bin" 
=======
# ♻️ Interactive Bin — Vision AI for Smart Waste Segregation

A hackathon-ready, production-grade AI waste classification platform.

---

## 🚀 Quick Start

### 1. Backend Setup

```bash
cd backend
pip install -r requirements.txt
cp .env.example .env
# Edit .env and add your API keys
uvicorn main:app --reload --port 8000
```

### 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev
# Open http://localhost:5173
```

---

## 🔑 Environment Variables

| Variable | Required | Description |
|---|---|---|
| `FEATHERLESS_API_KEY` | ✅ Yes | Featherless AI key for LLaVA vision model |
| `ELEVENLABS_API_KEY` | Optional | ElevenLabs voice synthesis key |
| `ELEVENLABS_VOICE_ID` | Optional | Voice ID (default: Rachel) |

> **No API keys?** The app runs in **demo mode** with mock data so you can still present the full UI.

---

## 📁 Folder Structure

```
interactive-bin/
├── backend/
│   ├── main.py              ← FastAPI server (all-in-one)
│   ├── requirements.txt
│   ├── .env.example
│   └── uploads/             ← Auto-created for saved images
│
└── frontend/
    ├── src/
    │   ├── App.jsx           ← Root router (Camera → Analyzing → Dashboard)
    │   ├── pages/
    │   │   ├── CameraPage.jsx    ← Live webcam capture
    │   │   └── DashboardPage.jsx ← 7-panel analysis dashboard
    │   └── components/
    │       ├── MaterialPanel.jsx     ← Image + material tags + confidence
    │       ├── WasteInfoPanel.jsx    ← Harm info + reuse ideas (tabbed)
    │       ├── BinPanel.jsx          ← Animated bin selector + voice
    │       ├── CarbonPanel.jsx       ← CO₂ savings + equivalents
    │       ├── GamificationPanel.jsx ← Eco score + badges + streak
    │       ├── RecyclerPanel.jsx     ← Recycler cards + notify
    │       └── MetadataPanel.jsx     ← Full analysis metadata
    ├── index.html
    ├── package.json
    ├── vite.config.js
    ├── tailwind.config.js
    └── postcss.config.js
```

---

## 🌐 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/analyze` | Upload image → AI analysis + bin + carbon |
| POST | `/voice` | Text → ElevenLabs speech audio stream |
| GET | `/session` | Session totals (carbon, score, badges) |
| POST | `/session/reset` | Reset session |
| GET | `/recyclers` | List recycling companies |
| POST | `/notify` | Notify a recycler (mock) |

---

## 🎯 Features

- 📷 **Live webcam capture** with scan animation
- 🤖 **LLaVA Vision AI** via Featherless API for material classification
- 🗑️ **Smart bin recommendation** with animated 4-bin selector
- 🔊 **Voice instructions** via ElevenLabs (browser TTS fallback)
- 🌍 **Carbon impact calculator** with real-world equivalents
- 🏆 **Gamification** — eco score, streaks, badges
- ♻️ **Recycler matching** with one-click notify
- 📊 **Full metadata panel** — model, latency, image info
>>>>>>> 3879e0d (kinda proto?)
