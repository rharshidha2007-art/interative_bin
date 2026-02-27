// backend/server.js

require("dotenv").config();
const express = require("express");
const cors    = require("cors");
const jwt     = require("jsonwebtoken");
const bcrypt  = require("bcryptjs");
const db      = require("./db");

const app    = express();
const PORT   = process.env.PORT || 4000;
const SECRET = process.env.JWT_SECRET || "ecodel_secret_key_change_in_prod";

app.use(cors({ origin: "*" }));
app.use(express.json());

// ── Middleware: verify JWT ─────────────────────────────────────────────────────

function authMiddleware(req, res, next) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith("Bearer ")) {
    return res.status(401).json({ error: "No token provided" });
  }
  try {
    const token = header.split(" ")[1];
    req.user = jwt.verify(token, SECRET);
    next();
  } catch {
    return res.status(401).json({ error: "Invalid or expired token" });
  }
}

// ── POST /api/auth/login ──────────────────────────────────────────────────────
// Returns user info + JWT + whether language is already set

app.post("/api/auth/login", (req, res) => {
  const { email, password } = req.body;
  if (!email || !password)
    return res.status(400).json({ error: "Email and password required" });

  const user = db.prepare("SELECT * FROM users WHERE email = ?").get(email);
  if (!user || !bcrypt.compareSync(password, user.password))
    return res.status(401).json({ error: "Invalid email or password" });

  // Get user preferences
  const prefs = db
    .prepare("SELECT * FROM user_preferences WHERE user_id = ?")
    .get(user.id);

  const token = jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    SECRET,
    { expiresIn: "7d" }
  );

  return res.json({
    token,
    user: {
      id:     user.id,
      email:  user.email,
      name:   user.name,
      role:   user.role,
      org:    user.org,
      avatar: user.avatar,
    },
    preferences: {
      language:      prefs?.language      || null,
      theme:         prefs?.theme         || "dark",
      // Key flag: tells frontend if language setup is needed
      language_set:  !!prefs?.language,
    },
  });
});

// ── GET /api/preferences ──────────────────────────────────────────────────────
// Get current user's preferences

app.get("/api/preferences", authMiddleware, (req, res) => {
  const prefs = db
    .prepare("SELECT * FROM user_preferences WHERE user_id = ?")
    .get(req.user.id);

  if (!prefs) return res.status(404).json({ error: "Preferences not found" });

  return res.json({
    language:     prefs.language,
    theme:        prefs.theme,
    language_set: !!prefs.language,
    updated_at:   prefs.updated_at,
  });
});

// ── PUT /api/preferences/language ─────────────────────────────────────────────
// Save or update language preference

app.put("/api/preferences/language", authMiddleware, (req, res) => {
  const { language } = req.body;

  const VALID_LANGUAGES = ["English", "Hindi", "Tamil", "Malayalam", "Telugu", "Kannada", "Bengali"];
  if (!language || !VALID_LANGUAGES.includes(language))
    return res.status(400).json({ error: `Invalid language. Must be one of: ${VALID_LANGUAGES.join(", ")}` });

  db.prepare(`
    UPDATE user_preferences
    SET language = ?, language_set_at = datetime('now'), updated_at = datetime('now')
    WHERE user_id = ?
  `).run(language, req.user.id);

  return res.json({
    success:  true,
    message:  `Language set to ${language}`,
    language,
  });
});

// ── PUT /api/preferences/theme ────────────────────────────────────────────────

app.put("/api/preferences/theme", authMiddleware, (req, res) => {
  const { theme } = req.body;
  if (!["dark", "light"].includes(theme))
    return res.status(400).json({ error: "Theme must be 'dark' or 'light'" });

  db.prepare(`
    UPDATE user_preferences
    SET theme = ?, updated_at = datetime('now')
    WHERE user_id = ?
  `).run(theme, req.user.id);

  return res.json({ success: true, theme });
});

// ── GET /api/auth/me ──────────────────────────────────────────────────────────

app.get("/api/auth/me", authMiddleware, (req, res) => {
  const user  = db.prepare("SELECT id, email, name, role, org, avatar FROM users WHERE id = ?").get(req.user.id);
  const prefs = db.prepare("SELECT * FROM user_preferences WHERE user_id = ?").get(req.user.id);

  return res.json({
    user,
    preferences: {
      language:     prefs?.language || null,
      theme:        prefs?.theme    || "dark",
      language_set: !!prefs?.language,
    },
  });
});

// ── Health check ──────────────────────────────────────────────────────────────

app.get("/", (req, res) => res.json({ status: "ok", message: "Ecodel API running" }));

app.listen(PORT, () => console.log(`🚀 Ecodel backend running on http://localhost:${PORT}`));
