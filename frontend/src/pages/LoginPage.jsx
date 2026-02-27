import { useState } from "react"
import { useAuth } from "../context/AuthContext"

// Quick-fill demo accounts shown as buttons
const DEMO_ACCOUNTS = [
  { label: "Priya (Admin)",   email: "admin@ecodel.app",   password: "admin123", role: "admin", color: "#f59e0b" },
  { label: "Kavitha (Admin)", email: "college@ecodel.app", password: "admin123", role: "admin", color: "#f59e0b" },
  { label: "Arjun (User)",    email: "user@ecodel.app",    password: "user123",  role: "user",  color: "#4ade80" },
  { label: "Ravi (User)",     email: "student@ecodel.app", password: "user123",  role: "user",  color: "#4ade80" },
  { label: "Suresh (Admin)",  email: "office@ecodel.app",  password: "admin123", role: "admin", color: "#f59e0b" },
  { label: "Divya (User)",    email: "emp@ecodel.app",     password: "user123",  role: "user",  color: "#4ade80" },
]

export default function LoginPage() {
  const { login } = useAuth()

  const [email,   setEmail]   = useState("")
  const [password,setPassword]= useState("")
  const [error,   setError]   = useState("")
  const [loading, setLoading] = useState(false)
  const [showPwd, setShowPwd] = useState(false)

  // ── Submit ─────────────────────────────────────────────────────────────────
  const handleSubmit = async (e) => {
    e.preventDefault()
    setError("")
    setLoading(true)
    try {
      await login(email, password)
      // AuthContext sets the user → App re-renders to correct dashboard
    } catch (err) {
      setError(err.message || "Login failed. Check your credentials.")
    } finally {
      setLoading(false)
    }
  }

  // ── Quick fill ─────────────────────────────────────────────────────────────
  const quickFill = (account) => {
    setEmail(account.email)
    setPassword(account.password)
    setError("")
  }

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "radial-gradient(ellipse 90% 70% at 50% 0%, #0a2012 0%, #070d0a 65%)",
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      padding: "24px",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Decorative ambient rings */}
      {[1,2,3,4].map(i => (
        <div key={i} style={{
          position: "absolute", borderRadius: "50%", pointerEvents: "none",
          border: "1px solid rgba(74,222,128,0.04)",
          width: `${i * 240}px`, height: `${i * 240}px`,
          top: "50%", left: "50%", transform: "translate(-50%,-50%)",
        }}/>
      ))}

      <div style={{ width: "100%", maxWidth: 440, position: "relative", zIndex: 1 }}>

        {/* ── Logo ── */}
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <div style={{
            display: "inline-flex", alignItems: "center", justifyContent: "center",
            width: 60, height: 60, borderRadius: 18, fontSize: 28, marginBottom: 14,
            background: "linear-gradient(135deg,#22c55e,#16a34a)",
            boxShadow: "0 8px 28px rgba(34,197,94,0.3)",
          }}>♻️</div>
          <h1 style={{ fontSize: 30, fontWeight: 800, letterSpacing: "-0.02em", color: "#e2f0e7" }}>
            Eco<span style={{ color: "#4ade80" }}>Del</span>
          </h1>
          <p style={{ color: "#6b9e78", fontSize: 13, marginTop: 4 }}>
            AI Waste Segregation Platform
          </p>
        </div>

        {/* ── Card ── */}
        <div style={{
          background: "#0d1a12",
          border: "1px solid #1c3322",
          borderRadius: 20,
          padding: 28,
        }}>

          {/* ── Form ── */}
          <form onSubmit={handleSubmit}>
            <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 18 }}>

              {/* Email */}
              <div>
                <label style={{
                  display: "block", fontSize: 10, color: "#6b9e78",
                  letterSpacing: "0.1em", textTransform: "uppercase",
                  fontFamily: "monospace", marginBottom: 6,
                }}>Email</label>
                <input
                  type="email"
                  placeholder="you@ecodel.app"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                  style={{
                    width: "100%", background: "#112016", border: "1px solid #1c3322",
                    borderRadius: 10, padding: "12px 16px", color: "#e2f0e7",
                    fontFamily: "inherit", fontSize: 14, outline: "none",
                    transition: "border-color 0.2s",
                  }}
                  onFocus={e  => e.target.style.borderColor = "#22c55e"}
                  onBlur={e   => e.target.style.borderColor = "#1c3322"}
                />
              </div>

              {/* Password */}
              <div>
                <label style={{
                  display: "block", fontSize: 10, color: "#6b9e78",
                  letterSpacing: "0.1em", textTransform: "uppercase",
                  fontFamily: "monospace", marginBottom: 6,
                }}>Password</label>
                <div style={{ position: "relative" }}>
                  <input
                    type={showPwd ? "text" : "password"}
                    placeholder="••••••••"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                    style={{
                      width: "100%", background: "#112016", border: "1px solid #1c3322",
                      borderRadius: 10, padding: "12px 46px 12px 16px", color: "#e2f0e7",
                      fontFamily: "inherit", fontSize: 14, outline: "none",
                      transition: "border-color 0.2s",
                    }}
                    onFocus={e => e.target.style.borderColor = "#22c55e"}
                    onBlur={e  => e.target.style.borderColor = "#1c3322"}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPwd(p => !p)}
                    style={{
                      position: "absolute", right: 12, top: "50%",
                      transform: "translateY(-50%)",
                      background: "none", border: "none", color: "#6b9e78",
                      cursor: "pointer", fontSize: 16, padding: 4,
                    }}
                  >
                    {showPwd ? "🙈" : "👁"}
                  </button>
                </div>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div style={{
                background: "rgba(248,113,113,0.1)", border: "1px solid rgba(248,113,113,0.3)",
                borderRadius: 8, padding: "10px 14px", fontSize: 13,
                color: "#f87171", marginBottom: 14,
              }}>
                ⚠ {error}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              style={{
                width: "100%", padding: 13,
                background: loading ? "#166534" : "linear-gradient(135deg,#22c55e,#16a34a)",
                border: "none", borderRadius: 10, color: "#fff",
                fontFamily: "inherit", fontSize: 15, fontWeight: 700,
                cursor: loading ? "not-allowed" : "pointer",
                transition: "opacity 0.2s",
                opacity: loading ? 0.8 : 1,
              }}
            >
              {loading ? "Signing in…" : "Sign In →"}
            </button>
          </form>

          {/* ── Quick Demo Logins ── */}
          <div style={{ marginTop: 24 }}>
            <div style={{
              fontSize: 10, color: "#6b9e78", letterSpacing: "0.1em",
              textTransform: "uppercase", fontFamily: "monospace",
              textAlign: "center", marginBottom: 12,
            }}>
              Quick Demo Login
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              {DEMO_ACCOUNTS.map((acc, i) => (
                <button
                  key={i}
                  onClick={() => quickFill(acc)}
                  style={{
                    padding: "9px 12px", background: "#112016",
                    border: "1px solid #1c3322", borderRadius: 10,
                    cursor: "pointer", textAlign: "left",
                    fontFamily: "inherit", transition: "border-color 0.2s",
                    display: "flex", alignItems: "center", gap: 8,
                  }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = acc.color}
                  onMouseLeave={e => e.currentTarget.style.borderColor = "#1c3322"}
                >
                  {/* Mini avatar */}
                  <div style={{
                    width: 28, height: 28, borderRadius: "50%", flexShrink: 0,
                    background: acc.role === "admin"
                      ? "linear-gradient(135deg,#f59e0b,#d97706)"
                      : "linear-gradient(135deg,#4ade80,#22c55e)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 10, fontWeight: 800, color: "#fff",
                  }}>
                    {acc.label.split(" ")[0].slice(0,2).toUpperCase()}
                  </div>
                  <div>
                    <div style={{ fontSize: 11, fontWeight: 600, color: "#e2f0e7" }}>
                      {acc.label.split(" ")[0]}
                    </div>
                    <div style={{
                      fontSize: 10, padding: "1px 6px", borderRadius: 999,
                      display: "inline-block", fontFamily: "monospace",
                      color: acc.color,
                      background: acc.role === "admin" ? "rgba(251,191,36,0.1)" : "rgba(74,222,128,0.1)",
                      border: `1px solid ${acc.role === "admin" ? "rgba(251,191,36,0.2)" : "rgba(74,222,128,0.2)"}`,
                    }}>
                      {acc.role}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* ── Credentials hint ── */}
          <div style={{
            marginTop: 18, padding: "10px 14px",
            background: "rgba(74,222,128,0.05)",
            border: "1px solid rgba(74,222,128,0.12)",
            borderRadius: 8, fontSize: 11, color: "#6b9e78",
            fontFamily: "monospace", lineHeight: 1.6,
          }}>
            <span style={{ color: "#4ade80", fontWeight: 600 }}>Admin:</span> any @ecodel.app + admin123
            <br/>
            <span style={{ color: "#4ade80", fontWeight: 600 }}>User:</span>&nbsp; any @ecodel.app + user123
          </div>
        </div>

        <p style={{
          textAlign: "center", marginTop: 16,
          fontSize: 11, color: "#3a5a42",
        }}>
          No backend required · Mock auth · localStorage session
        </p>
      </div>
    </div>
  )
}
