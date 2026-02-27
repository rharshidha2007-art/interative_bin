import { useEffect, useState, useRef } from "react"

const BINS = [
  { color:"Green",  hex:"#22c55e", emoji:"🟢", label:"Organic",     category:"Wet" },
  { color:"Blue",   hex:"#3b82f6", emoji:"🔵", label:"Recyclable",  category:"Dry" },
  { color:"Red",    hex:"#ef4444", emoji:"🔴", label:"Hazardous",   category:"Hazardous" },
  { color:"Black",  hex:"#6b7280", emoji:"⚫", label:"General",     category:"General" },
]

export default function BinPanel({ data }) {
  const bin = data?.sustainability?.bin || {}
  const instruction = bin.instruction || ""
  const activeColor = bin.color || ""
  const [voiced, setVoiced] = useState(false)
  const audioRef = useRef(null)

  const speakInstruction = async () => {
    if (!instruction || voiced) return
    try {
      const res = await fetch("http://localhost:8000/voice", {
        method:"POST", headers:{"Content-Type":"application/json"},
        body: JSON.stringify({text: instruction})
      })
      if (!res.ok) throw new Error()
      const blob = await res.blob()
      const url = URL.createObjectURL(blob)
      if (audioRef.current) { audioRef.current.src = url; audioRef.current.play() }
      setVoiced(true)
    } catch {
      // Fallback to browser TTS
      if ("speechSynthesis" in window) {
        const u = new SpeechSynthesisUtterance(instruction)
        u.rate = 0.9; u.pitch = 1
        window.speechSynthesis.speak(u)
        setVoiced(true)
      }
    }
  }

  // Auto-speak on load
  useEffect(() => {
    const t = setTimeout(() => speakInstruction(), 1500)
    return () => clearTimeout(t)
  }, [instruction])

  return (
    <div className="glass-card h-full flex flex-col p-5 gap-4">
      <div className="flex items-center justify-between">
        <span className="panel-label">Smart Bin Guide</span>
        <button onClick={speakInstruction} className="text-xs text-cyan-400 font-mono hover:text-cyan-300 flex items-center gap-1">
          🔊 {voiced ? "REPLAY" : "PLAY"}
        </button>
      </div>
      <audio ref={audioRef} className="hidden" />

      {/* Bin icons */}
      <div className="grid grid-cols-2 gap-3 flex-1">
        {BINS.map(b => {
          const isActive = b.color === activeColor
          return (
            <div key={b.color}
              className={`relative rounded-xl p-4 flex flex-col items-center gap-2 border transition-all duration-500 cursor-default ${isActive ? "border-opacity-60 scale-105 shadow-lg" : "border-white/5 opacity-40"}`}
              style={isActive ? {borderColor:b.hex, backgroundColor:`${b.hex}15`, boxShadow:`0 0 20px ${b.hex}30`} : {}}>
              {isActive && <div className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-white flex items-center justify-center text-xs">✓</div>}
              {/* Animated bin SVG */}
              <div className="relative">
                <svg width="40" height="48" viewBox="0 0 40 48" fill="none">
                  {/* Bin lid */}
                  <rect x="4" y="4" width="32" height="5" rx="2" fill={isActive ? b.hex : "#374151"} opacity={isActive ? 1 : 0.4} />
                  <rect x="14" y="1" width="12" height="5" rx="1.5" fill={isActive ? b.hex : "#374151"} opacity={isActive ? 0.8 : 0.3} />
                  {/* Bin body */}
                  <path d="M7 10 L10 46 H30 L33 10 Z" fill={isActive ? `${b.hex}30` : "#1e293b"} stroke={isActive ? b.hex : "#374151"} strokeWidth="1.5" opacity={isActive ? 1 : 0.4} />
                  {/* Bin lines */}
                  <line x1="15" y1="18" x2="14" y2="38" stroke={isActive ? b.hex : "#374151"} strokeWidth="1" opacity="0.5" />
                  <line x1="20" y1="18" x2="20" y2="38" stroke={isActive ? b.hex : "#374151"} strokeWidth="1" opacity="0.5" />
                  <line x1="25" y1="18" x2="26" y2="38" stroke={isActive ? b.hex : "#374151"} strokeWidth="1" opacity="0.5" />
                </svg>
                {isActive && <div className="absolute inset-0 animate-ping opacity-20 rounded" style={{backgroundColor:b.hex}} />}
              </div>
              <span className="text-xs font-bold" style={{color: isActive ? b.hex : "#6b7280"}}>{b.color}</span>
              <span className="text-xs text-center" style={{color: isActive ? "#cbd5e1" : "#4b5563"}}>{b.label}</span>
            </div>
          )
        })}
      </div>

      {/* Instruction */}
      {instruction && (
        <div className="rounded-xl p-4 border text-sm leading-relaxed" style={{borderColor:`${bin.hex}30`, backgroundColor:`${bin.hex}10`, color:"#e2e8f0"}}>
          <div className="text-xs font-mono mb-2" style={{color:bin.hex}}>📢 INSTRUCTION</div>
          {instruction}
        </div>
      )}
    </div>
  )
}
