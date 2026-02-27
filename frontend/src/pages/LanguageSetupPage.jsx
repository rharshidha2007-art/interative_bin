// src/pages/LanguageSetupPage.jsx
import { useState } from "react"
import { useAuth } from "../context/AuthContext"

const LANGUAGES = [
  { code: "English",   label: "English",    native: "English",    flag: "🇬🇧", voice: "Rachel" },
  { code: "Hindi",     label: "Hindi",      native: "हिन्दी",       flag: "🇮🇳", voice: "Aria"   },
  { code: "Tamil",     label: "Tamil",      native: "தமிழ்",        flag: "🌿", voice: "Meera"  },
  { code: "Malayalam", label: "Malayalam",  native: "മലയാളം",      flag: "🌴", voice: "Priya"  },
  { code: "Telugu",    label: "Telugu",     native: "తెలుగు",       flag: "⭐", voice: "Kavya"  },
  { code: "Kannada",   label: "Kannada",    native: "ಕನ್ನಡ",        flag: "🔴", voice: "Deepa"  },
  { code: "Bengali",   label: "Bengali",    native: "বাংলা",         flag: "🌸", voice: "Sneha"  },
]

export default function LanguageSetupPage() {
  const { user, saveLanguage } = useAuth()
  const [selected, setSelected] = useState(null)
  const [saving,   setSaving]   = useState(false)
  const [error,    setError]    = useState("")

  const handleConfirm = async () => {
    if (!selected) return
    setSaving(true)
    setError("")
    try {
      await saveLanguage(selected)
      // AuthContext updates preferences.language_set → App re-renders to home
    } catch (e) {
      setError(e.message)
      setSaving(false)
    }
  }

  return (
    <div style={{
      minHeight: "100vh",
      background: "radial-gradient(ellipse 80% 60% at 50% -10%, #0d2818 0%, #030712 65%)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "'Outfit', sans-serif",
      padding: "24px",
      position: "relative",
      overflow: "hidden",
    }}>
      <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;700;800&display=swap" rel="stylesheet" />

      {/* Background grid */}
      <div style={{
        position: "absolute", inset: 0, opacity: 0.04,
        backgroundImage: "linear-gradient(#4ade80 1px, transparent 1px), linear-gradient(90deg, #4ade80 1px, transparent 1px)",
        backgroundSize: "40px 40px", pointerEvents: "none",
      }} />

      {/* Glow blobs */}
      <div style={{ position:"absolute", top:"10%", left:"20%", width:300, height:300, borderRadius:"50%", background:"rgba(74,222,128,0.04)", filter:"blur(80px)", pointerEvents:"none" }} />
      <div style={{ position:"absolute", bottom:"10%", right:"20%", width:250, height:250, borderRadius:"50%", background:"rgba(34,197,94,0.06)", filter:"blur(60px)", pointerEvents:"none" }} />

      <div style={{ width: "100%", maxWidth: 560, position: "relative", zIndex: 1 }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <div style={{
            display: "inline-flex", alignItems: "center", justifyContent: "center",
            width: 64, height: 64, borderRadius: 20, fontSize: 32, marginBottom: 20,
            background: "linear-gradient(135deg, #22c55e, #16a34a)",
            boxShadow: "0 12px 40px rgba(34,197,94,0.3)",
          }}>🎙️</div>

          <h1 style={{ fontSize: 32, fontWeight: 800, color: "#f1f5f9", margin: "0 0 8px", letterSpacing: "-0.03em" }}>
            Welcome, {user?.name?.split(" ")[0]}!
          </h1>
          <p style={{ color: "#64748b", fontSize: 15, margin: 0 }}>
            Choose your preferred language for AI voice output.<br />
            <span style={{ color: "#4ade80", fontWeight: 600 }}>You can change this later in Settings.</span>
          </p>
        </div>

        {/* Language grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(145px, 1fr))",
          gap: 12,
          marginBottom: 28,
        }}>
          {LANGUAGES.map(lang => {
            const isSelected = selected === lang.code
            return (
              <button
                key={lang.code}
                onClick={() => setSelected(lang.code)}
                style={{
                  padding: "18px 12px",
                  background: isSelected
                    ? "linear-gradient(135deg, rgba(34,197,94,0.15), rgba(74,222,128,0.08))"
                    : "rgba(15,23,42,0.8)",
                  border: isSelected
                    ? "2px solid #4ade80"
                    : "2px solid rgba(255,255,255,0.06)",
                  borderRadius: 14,
                  cursor: "pointer",
                  textAlign: "center",
                  transition: "all 0.2s ease",
                  transform: isSelected ? "scale(1.03)" : "scale(1)",
                  boxShadow: isSelected ? "0 0 20px rgba(74,222,128,0.2)" : "none",
                  backdropFilter: "blur(12px)",
                }}
              >
                <div style={{ fontSize: 28, marginBottom: 8 }}>{lang.flag}</div>
                <div style={{
                  fontSize: 15, fontWeight: 700,
                  color: isSelected ? "#4ade80" : "#e2e8f0",
                  marginBottom: 2,
                }}>
                  {lang.label}
                </div>
                <div style={{ fontSize: 12, color: "#475569" }}>{lang.native}</div>
                {isSelected && (
                  <div style={{
                    marginTop: 8, fontSize: 10,
                    color: "#4ade80",
                    background: "rgba(74,222,128,0.1)",
                    borderRadius: 20, padding: "2px 8px",
                    display: "inline-block",
                    fontWeight: 600, letterSpacing: "0.05em",
                  }}>
                    ✓ SELECTED
                  </div>
                )}
              </button>
            )
          })}
        </div>

        {/* Selected info */}
        {selected && (
          <div style={{
            background: "rgba(74,222,128,0.06)",
            border: "1px solid rgba(74,222,128,0.15)",
            borderRadius: 12, padding: "12px 18px",
            marginBottom: 16, display: "flex",
            alignItems: "center", gap: 12,
          }}>
            <span style={{ fontSize: 20 }}>🎙️</span>
            <div>
              <div style={{ color: "#e2e8f0", fontSize: 14, fontWeight: 600 }}>
                AI Voice: {LANGUAGES.find(l => l.code === selected)?.voice}
              </div>
              <div style={{ color: "#64748b", fontSize: 12 }}>
                ElevenLabs voice assigned for {selected}
              </div>
            </div>
          </div>
        )}

        {/* Error */}
        {error && (
          <div style={{
            background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)",
            borderRadius: 10, padding: "10px 16px", color: "#f87171",
            fontSize: 13, marginBottom: 16,
          }}>
            ⚠ {error}
          </div>
        )}

        {/* Confirm button */}
        <button
          onClick={handleConfirm}
          disabled={!selected || saving}
          style={{
            width: "100%", padding: "15px",
            background: selected
              ? "linear-gradient(135deg, #22c55e, #16a34a)"
              : "rgba(255,255,255,0.05)",
            border: "none", borderRadius: 12,
            color: selected ? "#fff" : "#475569",
            fontFamily: "'Outfit', sans-serif",
            fontSize: 16, fontWeight: 700,
            cursor: selected ? "pointer" : "not-allowed",
            transition: "all 0.2s",
            boxShadow: selected ? "0 8px 24px rgba(34,197,94,0.25)" : "none",
          }}
        >
          {saving ? "Saving…" : selected ? `Continue with ${selected} →` : "Select a language to continue"}
        </button>

        <p style={{ textAlign: "center", color: "#334155", fontSize: 12, marginTop: 16 }}>
          This setting can be changed anytime via Settings → Change Language
        </p>
      </div>
    </div>
  )
}
