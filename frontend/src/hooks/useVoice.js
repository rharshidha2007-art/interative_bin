// src/hooks/useVoice.js
// Hook to speak text using ElevenLabs based on saved language preference

import { useAuth } from "../context/AuthContext"

// Map language → ElevenLabs voice ID
// Replace these with your actual ElevenLabs voice IDs
const VOICE_MAP = {
  English:   "21m00Tcm4TlvDq8ikWAM", // Rachel
  Hindi:     "AZnzlk1XvdvUeBnXmlld", // Domi  (use actual Hindi voice ID)
  Tamil:     "EXAVITQu4vr4xnSDxMaL", // Bella (use actual Tamil voice ID)
  Malayalam: "ErXwobaYiN019PkySvjV", // Antoni
  Telugu:    "VR6AewLTigWG4xSOukaG", // Arnold
  Kannada:   "pNInz6obpgDQGcFmaJgB", // Adam
  Bengali:   "yoZ06aMxZJJ28mfd3POQ", // Sam
}

export function useVoice() {
  const { preferences } = useAuth()

  const speak = async (text, apiKey) => {
    const language = preferences?.language || "English"
    const voiceId  = VOICE_MAP[language] || VOICE_MAP["English"]

    if (!apiKey) {
      // Fallback to browser TTS if no ElevenLabs key
      const utter = new SpeechSynthesisUtterance(text)
      window.speechSynthesis.speak(utter)
      return
    }

    try {
      const res = await fetch(
        `https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`,
        {
          method: "POST",
          headers: {
            "xi-api-key":   apiKey,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            text,
            model_id: "eleven_multilingual_v2",
            voice_settings: { stability: 0.5, similarity_boost: 0.75 },
          }),
        }
      )

      if (!res.ok) throw new Error("ElevenLabs API error")

      const blob      = await res.blob()
      const audioUrl  = URL.createObjectURL(blob)
      const audio     = new Audio(audioUrl)
      audio.play()
    } catch (err) {
      console.error("Voice error:", err)
      // Fallback to browser TTS
      const utter = new SpeechSynthesisUtterance(text)
      window.speechSynthesis.speak(utter)
    }
  }

  return {
    speak,
    currentLanguage: preferences?.language || "English",
    voiceId: VOICE_MAP[preferences?.language || "English"],
  }
}
