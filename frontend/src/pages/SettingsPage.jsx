// src/pages/SettingsPage.jsx
import { useState } from "react"
import { useAuth } from "../context/AuthContext"

const LANGUAGES = [
  { code: "English",   native: "English",  flag: "🇬🇧" },
  { code: "Hindi",     native: "हिन्दी",    flag: "🇮🇳" },
  { code: "Tamil",     native: "தமிழ்",     flag: "🌿" },
  { code: "Malayalam", native: "മലയാളം",   flag: "🌴" },
  { code: "Telugu",    native: "తెలుగు",    flag: "⭐" },
  { code: "Kannada",   native: "ಕನ್ನಡ",     flag: "🔴" },
  { code: "Bengali",   native: "বাংলা",      flag: "🌸" },
]

export default function SettingsPage({ onBack }) {
  const { user, preferences, saveLanguage, logout } = useAuth()
  const [showLangModal, setShowLangModal] = useState(false)
  const [selectedLang,  setSelectedLang]  = useState(preferences?.language || "English")
  const [saving,        setSaving]        = useState(false)
  const [saved,         setSaved]         = useState(false)
  const [error,         setError]         = useState("")

  const handleSaveLanguage = async () => {
    setSaving(true)
    setError("")
    try {
      await saveLanguage(selectedLang)
      setSaved(true)
      setTimeout(() => {
        setSaved(false)
        setShowLangModal(false)
      }, 1500)
    } catch (e) {
      setError(e.message)
    } finally {
      setSaving(false)
    }
  }

  const currentLang = LANGUAGES.find(l => l.code === preferences?.language)

  return (
    <div style={{
      minHeight: "100vh",
      background: "#030712",
      fontFamily: "'Outfit', sans-serif",
      color: "#e2e8f0",
      padding: "0 0 80px",
    }}>
      <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;700;800&display=swap" rel="stylesheet" />

      {/* Header */}
      <div style={{
        padding: "20px 24px",
        borderBottom: "1px solid #0f172a",
        display: "flex", alignItems: "center", gap: 16,
        background: "rgba(15,23,42,0.8)",
        backdropFilter: "blur(12px)",
        position: "sticky", top: 0, zIndex: 10,
      }}>
        {onBack && (
          <button onClick={onBack} style={{
            background: "rgba(255,255,255,0.06)", border: "none",
            borderRadius: 8, padding: "8px 12px", cursor: "pointer",
            color: "#94a3b8", fontSize: 14,
          }}>← Back</button>
        )}
        <div>
          <h1 style={{ margin: 0, fontSize: 20, fontWeight: 700 }}>Settings</h1>
          <p style={{ margin: 0, fontSize: 12, color: "#475569" }}>Manage your preferences</p>
        </div>
      </div>

      <div style={{ maxWidth: 560, margin: "0 auto", padding: "24px 20px" }}>

        {/* Profile section */}
        <div style={{
          background: "rgba(15,23,42,0.8)", border: "1px solid rgba(255,255,255,0.06)",
          borderRadius: 16, padding: 20, marginBottom: 16,
        }}>
          <div style={{ fontSize: 11, color: "#475569", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 16, fontWeight: 600 }}>
            Profile
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{
              width: 48, height: 48, borderRadius: "50%", flexShrink: 0,
              background: user?.role === "admin"
                ? "linear-gradient(135deg, #f59e0b, #d97706)"
                : "linear-gradient(135deg, #4ade80, #22c55e)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 14, fontWeight: 800, color: "#fff",
            }}>
              {user?.avatar}
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 16 }}>{user?.name}</div>
              <div style={{ fontSize: 13, color: "#64748b" }}>{user?.email}</div>
              <div style={{
                display: "inline-block", marginTop: 4,
                padding: "2px 8px", borderRadius: 20, fontSize: 11, fontWeight: 600,
                color: user?.role === "admin" ? "#fbbf24" : "#4ade80",
                background: user?.role === "admin" ? "rgba(251,191,36,0.1)" : "rgba(74,222,128,0.1)",
                border: `1px solid ${user?.role === "admin" ? "rgba(251,191,36,0.2)" : "rgba(74,222,128,0.2)"}`,
              }}>
                {user?.role?.toUpperCase()}
              </div>
            </div>
          </div>
        </div>

        {/* Voice & Language section */}
        <div style={{
          background: "rgba(15,23,42,0.8)", border: "1px solid rgba(255,255,255,0.06)",
          borderRadius: 16, padding: 20, marginBottom: 16,
        }}>
          <div style={{ fontSize: 11, color: "#475569", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 16, fontWeight: 600 }}>
            Voice & Language
          </div>

          {/* Current language row */}
          <div style={{
            display: "flex", alignItems: "center", justifyContent: "space-between",
            padding: "14px 0",
            borderBottom: "1px solid rgba(255,255,255,0.04)",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <span style={{ fontSize: 22 }}>🎙️</span>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600 }}>AI Voice Language</div>
                <div style={{ fontSize: 12, color: "#64748b" }}>Used for ElevenLabs voice output</div>
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              {currentLang && (
                <span style={{ fontSize: 14, color: "#94a3b8" }}>
                  {currentLang.flag} {currentLang.code}
                </span>
              )}
              <button
                onClick={() => setShowLangModal(true)}
                style={{
                  padding: "8px 14px",
                  background: "rgba(74,222,128,0.1)",
                  border: "1px solid rgba(74,222,128,0.2)",
                  borderRadius: 8, cursor: "pointer",
                  color: "#4ade80", fontSize: 13, fontWeight: 600,
                  fontFamily: "'Outfit', sans-serif",
                }}
              >
                Change
              </button>
            </div>
          </div>

          {/* Voice preview info */}
          <div style={{ padding: "14px 0", display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ fontSize: 22 }}>🔊</span>
            <div>
              <div style={{ fontSize: 14, fontWeight: 600 }}>Voice Provider</div>
              <div style={{ fontSize: 12, color: "#4ade80" }}>ElevenLabs — Active</div>
            </div>
          </div>
        </div>

        {/* Account section */}
        <div style={{
          background: "rgba(15,23,42,0.8)", border: "1px solid rgba(255,255,255,0.06)",
          borderRadius: 16, padding: 20, marginBottom: 16,
        }}>
          <div style={{ fontSize: 11, color: "#475569", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 16, fontWeight: 600 }}>
            Account
          </div>
          <button
            onClick={logout}
            style={{
              width: "100%", padding: "12px",
              background: "rgba(239,68,68,0.08)",
              border: "1px solid rgba(239,68,68,0.2)",
              borderRadius: 10, cursor: "pointer",
              color: "#f87171", fontFamily: "'Outfit', sans-serif",
              fontSize: 14, fontWeight: 600,
            }}
          >
            Sign Out
          </button>
        </div>
      </div>

      {/* ── Language Change Modal ─────────────────────────────────────────── */}
      {showLangModal && (
        <div style={{
          position: "fixed", inset: 0, zIndex: 50,
          background: "rgba(0,0,0,0.7)",
          display: "flex", alignItems: "center", justifyContent: "center",
          padding: 20, backdropFilter: "blur(4px)",
        }}>
          <div style={{
            width: "100%", maxWidth: 480,
            background: "#0f172a",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 20, padding: 28,
            boxShadow: "0 24px 64px rgba(0,0,0,0.5)",
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
              <div>
                <h2 style={{ margin: 0, fontSize: 20, fontWeight: 700 }}>Change Language</h2>
                <p style={{ margin: "4px 0 0", fontSize: 13, color: "#64748b" }}>Select AI voice output language</p>
              </div>
              <button onClick={() => setShowLangModal(false)} style={{
                background: "rgba(255,255,255,0.06)", border: "none",
                borderRadius: 8, padding: "6px 10px", cursor: "pointer", color: "#94a3b8", fontSize: 16,
              }}>✕</button>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 20 }}>
              {LANGUAGES.map(lang => {
                const isActive = selectedLang === lang.code
                return (
                  <button
                    key={lang.code}
                    onClick={() => setSelectedLang(lang.code)}
                    style={{
                      padding: "14px 12px",
                      background: isActive ? "rgba(74,222,128,0.12)" : "rgba(255,255,255,0.03)",
                      border: isActive ? "2px solid #4ade80" : "2px solid rgba(255,255,255,0.06)",
                      borderRadius: 12, cursor: "pointer",
                      display: "flex", alignItems: "center", gap: 10,
                      transition: "all 0.15s",
                      fontFamily: "'Outfit', sans-serif",
                    }}
                  >
                    <span style={{ fontSize: 20 }}>{lang.flag}</span>
                    <div style={{ textAlign: "left" }}>
                      <div style={{ fontSize: 13, fontWeight: 600, color: isActive ? "#4ade80" : "#e2e8f0" }}>
                        {lang.code}
                      </div>
                      <div style={{ fontSize: 11, color: "#475569" }}>{lang.native}</div>
                    </div>
                  </button>
                )
              })}
            </div>

            {error && (
              <div style={{
                background: "rgba(239,68,68,0.1)", borderRadius: 8,
                padding: "10px 14px", color: "#f87171", fontSize: 13, marginBottom: 14,
              }}>⚠ {error}</div>
            )}

            <div style={{ display: "flex", gap: 10 }}>
              <button
                onClick={() => setShowLangModal(false)}
                style={{
                  flex: 1, padding: "12px",
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: 10, cursor: "pointer",
                  color: "#94a3b8", fontFamily: "'Outfit', sans-serif", fontSize: 14,
                }}
              >
                Cancel
              </button>
              <button
                onClick={handleSaveLanguage}
                disabled={saving || saved}
                style={{
                  flex: 2, padding: "12px",
                  background: saved ? "rgba(74,222,128,0.2)" : "linear-gradient(135deg, #22c55e, #16a34a)",
                  border: "none", borderRadius: 10, cursor: saving ? "wait" : "pointer",
                  color: "#fff", fontFamily: "'Outfit', sans-serif",
                  fontSize: 14, fontWeight: 700,
                  boxShadow: "0 4px 16px rgba(34,197,94,0.2)",
                }}
              >
                {saved ? "✓ Saved!" : saving ? "Saving…" : `Save — ${selectedLang}`}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
