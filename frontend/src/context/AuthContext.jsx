import { createContext, useContext, useState, useEffect } from "react"

// ── Mock Users (no Node backend needed) ─────────────────────────────────────
const MOCK_USERS = [
  {
    id: 1, email: "admin@ecodel.app", password: "admin123",
    role: "admin", name: "Priya Sharma", org: "Green Valley Apartments",
    org_id: 1, avatar: "PS", orgType: "Apartment"
  },
  {
    id: 2, email: "college@ecodel.app", password: "admin123",
    role: "admin", name: "Dr. Kavitha R.", org: "PSG College of Technology",
    org_id: 2, avatar: "KR", orgType: "College"
  },
  {
    id: 3, email: "user@ecodel.app", password: "user123",
    role: "user", name: "Arjun Mehta", org: "Green Valley Apartments",
    org_id: 1, avatar: "AM", orgType: "Apartment"
  },
  {
    id: 4, email: "student@ecodel.app", password: "user123",
    role: "user", name: "Ravi Kumar", org: "PSG College of Technology",
    org_id: 2, avatar: "RK", orgType: "College"
  },
  {
    id: 5, email: "office@ecodel.app", password: "admin123",
    role: "admin", name: "Suresh Menon", org: "TechCorp Office",
    org_id: 3, avatar: "SM", orgType: "Office"
  },
  {
    id: 6, email: "emp@ecodel.app", password: "user123",
    role: "user", name: "Divya Singh", org: "TechCorp Office",
    org_id: 3, avatar: "DS", orgType: "Office"
  },
]

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser]               = useState(null)
  const [preferences, setPreferences] = useState(null)
  const [loading, setLoading]         = useState(true)

  // ── Restore session on mount ────────────────────────────────────────────
  useEffect(() => {
    try {
      const saved = localStorage.getItem("ecodel_user")
      const prefs = localStorage.getItem("ecodel_prefs")
      if (saved) {
        setUser(JSON.parse(saved))
        setPreferences(prefs ? JSON.parse(prefs) : defaultPrefs())
      }
    } catch {
      localStorage.removeItem("ecodel_user")
      localStorage.removeItem("ecodel_prefs")
    } finally {
      setLoading(false)
    }
  }, [])

  // ── Login (local mock — no Node backend) ────────────────────────────────
  const login = async (email, password) => {
    // Simulate a small network delay for realism
    await new Promise(r => setTimeout(r, 600))

    const found = MOCK_USERS.find(
      u => u.email.toLowerCase() === email.toLowerCase().trim()
        && u.password === password
    )

    if (!found) {
      throw new Error("Invalid email or password")
    }

    // Strip password before storing
    const { password: _pw, ...safeUser } = found

    // Restore per-user preferences if they exist
    const savedPerUser = localStorage.getItem(`ecodel_prefs_${safeUser.id}`)
    const prefs = savedPerUser ? JSON.parse(savedPerUser) : defaultPrefs()

    localStorage.setItem("ecodel_user",  JSON.stringify(safeUser))
    localStorage.setItem("ecodel_prefs", JSON.stringify(prefs))

    setUser(safeUser)
    setPreferences(prefs)
    return { user: safeUser, preferences: prefs }
  }

  // ── Logout ────────────────────────────────────────────────────────────────
  const logout = () => {
    localStorage.removeItem("ecodel_user")
    localStorage.removeItem("ecodel_prefs")
    setUser(null)
    setPreferences(null)
  }

  // ── Save language preference (persisted per user) ─────────────────────────
  const saveLanguage = async (language) => {
    await new Promise(r => setTimeout(r, 400))

    const newPrefs = { ...preferences, language, language_set: true }

    localStorage.setItem("ecodel_prefs", JSON.stringify(newPrefs))
    if (user?.id) {
      localStorage.setItem(`ecodel_prefs_${user.id}`, JSON.stringify(newPrefs))
    }

    setPreferences(newPrefs)
    return { success: true, language }
  }

  return (
    <AuthContext.Provider value={{
      user,
      preferences,
      loading,
      login,
      logout,
      saveLanguage,
      isLoggedIn:    !!user,
      needsLanguage: !!user && !preferences?.language_set,
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)

// ── Helpers ──────────────────────────────────────────────────────────────────
function defaultPrefs() {
  return { language: null, language_set: false, theme: "dark" }
}
