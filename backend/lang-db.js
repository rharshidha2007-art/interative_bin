// backend/db.js
// SQLite database setup using better-sqlite3

const Database = require("better-sqlite3");
const path = require("path");

const DB_PATH = path.join(__dirname, "ecodel.db");

const db = new Database(DB_PATH);

// Enable WAL mode for better performance
db.pragma("journal_mode = WAL");

// ── Create tables ─────────────────────────────────────────────────────────────

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    email       TEXT    UNIQUE NOT NULL,
    password    TEXT    NOT NULL,
    name        TEXT    NOT NULL,
    role        TEXT    NOT NULL DEFAULT 'user',
    org         TEXT,
    avatar      TEXT,
    created_at  TEXT    DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS user_preferences (
    user_id         INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    language        TEXT    DEFAULT NULL,
    language_set_at TEXT    DEFAULT NULL,
    theme           TEXT    DEFAULT 'dark',
    updated_at      TEXT    DEFAULT (datetime('now'))
  );
`);

// ── Seed demo users if table is empty ─────────────────────────────────────────

const bcrypt = require("bcryptjs");

const seedUsers = [
  { email: "admin@ecodel.app",   password: "admin123", name: "Priya Sharma",   role: "admin", org: "Green Valley Apartments",     avatar: "PS" },
  { email: "user@ecodel.app",    password: "user123",  name: "Arjun Mehta",    role: "user",  org: "Green Valley Apartments",     avatar: "AM" },
  { email: "mgr@ecodel.app",     password: "mgr123",   name: "Dr. Kavitha R.", role: "admin", org: "PSG College of Technology",   avatar: "KR" },
  { email: "student@ecodel.app", password: "std123",   name: "Ravi Kumar",     role: "user",  org: "PSG College of Technology",   avatar: "RK" },
];

const countRow = db.prepare("SELECT COUNT(*) as count FROM users").get();
if (countRow.count === 0) {
  const insertUser = db.prepare(
    "INSERT INTO users (email, password, name, role, org, avatar) VALUES (?, ?, ?, ?, ?, ?)"
  );
  const insertPref = db.prepare(
    "INSERT INTO user_preferences (user_id) VALUES (?)"
  );

  for (const u of seedUsers) {
    const hash = bcrypt.hashSync(u.password, 10);
    const result = insertUser.run(u.email, hash, u.name, u.role, u.org, u.avatar);
    insertPref.run(result.lastInsertRowid);
  }
  console.log("✅ Database seeded with demo users");
}

module.exports = db;
