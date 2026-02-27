// src/utils/api.js
// Central API client for Interactive Bin backend

<<<<<<< HEAD
=======
// ✅ Vite uses import.meta.env instead of process.env
>>>>>>> 3879e0d (kinda proto?)
const BASE = import.meta.env.VITE_API_URL || "http://localhost:8000";

/**
 * Send captured image blob to backend for full analysis.
 * @param {Blob} imageBlob
 * @returns {Promise<Object>} Full analysis response
 */
export async function analyzeImage(imageBlob) {
  const form = new FormData();
  form.append("image", imageBlob, `capture_${Date.now()}.jpg`);
  const res = await fetch(`${BASE}/analyze`, { method: "POST", body: form });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.detail || `Server error ${res.status}`);
  }
  return res.json();
}

/** Get current session stats */
export async function getSession() {
  const res = await fetch(`${BASE}/session`);
  return res.json();
}

/** Reset session */
export async function resetSession() {
  const res = await fetch(`${BASE}/session/reset`, { method: "POST" });
  return res.json();
}

/** Send message to recycler (mock) */
export async function notifyRecycler(company, message, userContact) {
  const res = await fetch(`${BASE}/notify-recycler`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ company, message, userContact }),
  });
  return res.json();
}

/** Play base64 audio returned from TTS */
export function playAudio(base64Audio) {
  try {
    const binary = atob(base64Audio);
    const bytes  = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    const blob = new Blob([bytes], { type: "audio/mpeg" });
    const url  = URL.createObjectURL(blob);
    const audio = new Audio(url);
    audio.play();
    return audio;
  } catch (e) {
    console.warn("Audio playback failed:", e);
    return null;
  }
}
