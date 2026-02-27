<<<<<<< HEAD
import { motion } from "framer-motion"
import { useState, useEffect, useRef } from "react"

const BINS = [
  { key:"Wet",       hex:"#22c55e", label:"Green", desc:"Organic / Wet" },
  { key:"Dry",       hex:"#3b82f6", label:"Blue",  desc:"Recyclable / Dry" },
  { key:"Hazardous", hex:"#ef4444", label:"Red",   desc:"Hazardous" },
  { key:"General",   hex:"#6b7280", label:"Black", desc:"General Waste" },
]

function BinSVG({ hex, active }) {
  return (
    <div className="relative">
      <svg width="44" height="52" viewBox="0 0 44 52" fill="none">
        <rect x="6" y="5" width="32" height="5" rx="2" fill={active ? hex : "#374151"} opacity={active?1:0.3}/>
        <rect x="16" y="1" width="12" height="6" rx="1.5" fill={active ? hex : "#374151"} opacity={active?0.8:0.2}/>
        <path d="M9 11 L12 50 H32 L35 11 Z" fill={active ? `${hex}25` : "#1e293b"} stroke={active ? hex : "#374151"} strokeWidth="1.5" opacity={active?1:0.3}/>
        <line x1="17" y1="19" x2="16" y2="42" stroke={active?hex:"#374151"} strokeWidth="1" opacity="0.5"/>
        <line x1="22" y1="19" x2="22" y2="42" stroke={active?hex:"#374151"} strokeWidth="1" opacity="0.5"/>
        <line x1="27" y1="19" x2="28" y2="42" stroke={active?hex:"#374151"} strokeWidth="1" opacity="0.5"/>
      </svg>
      {active && (
        <motion.div className="absolute inset-0 rounded"
          animate={{opacity:[0,0.2,0]}} transition={{repeat:Infinity,duration:1.5}}
          style={{backgroundColor:hex}} />
      )}
    </div>
  )
}

export default function BinRecommendationPanel({ data }) {
  const bin = data?.sustainability?.bin || {}
  const instruction = bin.instruction || ""
  const activeKey = Object.entries({Wet:"Green",Dry:"Blue",Hazardous:"Red",General:"Black"})
    .find(([,v]) => v === bin.color)?.[0] || ""
  const [voiced, setVoiced] = useState(false)
  const audioRef = useRef(null)

  const speak = async () => {
    if (!instruction) return
    try {
      const res = await fetch("http://localhost:8000/voice", {
        method:"POST", headers:{"Content-Type":"application/json"},
        body: JSON.stringify({text: instruction})
      })
      if (res.ok) {
        const blob = await res.blob()
        const url = URL.createObjectURL(blob)
        if (audioRef.current) { audioRef.current.src = url; audioRef.current.play() }
      } else throw new Error()
    } catch {
      if ("speechSynthesis" in window) {
        const u = new SpeechSynthesisUtterance(instruction)
        u.rate = 0.9; window.speechSynthesis.speak(u)
      }
    }
    setVoiced(true)
  }

  useEffect(() => { const t = setTimeout(speak, 1800); return ()=>clearTimeout(t) }, [instruction])

  return (
    <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.3}}
      className="glass-card h-full flex flex-col p-5 gap-4">
      <div className="flex items-center justify-between">
        <span className="panel-label">Bin Recommendation</span>
        <button onClick={speak} className="text-xs font-mono text-cyan-400 hover:text-cyan-300">
          🔊 {voiced?"Replay":"Play"}
        </button>
      </div>
      <audio ref={audioRef} className="hidden"/>

      {/* Bin icons */}
      <div className="grid grid-cols-4 gap-2">
        {BINS.map(b => {
          const isActive = b.key === activeKey
          return (
            <motion.div key={b.key} animate={isActive?{scale:[1,1.06,1]}:{scale:1}}
              transition={{repeat:isActive?Infinity:0,duration:2}}
              className={`flex flex-col items-center gap-2 p-2 rounded-xl border transition-all ${isActive?"":"opacity-30"}`}
              style={isActive?{borderColor:`${b.hex}50`,backgroundColor:`${b.hex}10`,boxShadow:`0 0 16px ${b.hex}30`}:{borderColor:"#1e293b"}}>
              <BinSVG hex={b.hex} active={isActive}/>
              <span className="text-xs font-bold font-mono" style={{color:isActive?b.hex:"#4b5563"}}>{b.label}</span>
              <span className="text-center font-mono" style={{fontSize:"9px",color:isActive?"#94a3b8":"#374151"}}>{b.desc}</span>
              {isActive && <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{backgroundColor:b.hex}}/>}
            </motion.div>
          )
        })}
      </div>

      {/* Instruction box */}
      {bin.color && (
        <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.6}}
          className="rounded-xl p-4 border flex-1"
          style={{borderColor:`${bin.hex}30`,backgroundColor:`${bin.hex}10`}}>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{backgroundColor:`${bin.hex}20`}}>
              <span style={{color:bin.hex}}>♻</span>
            </div>
            <div>
              <p className="text-sm font-bold" style={{color:bin.hex}}>{bin.color} Bin</p>
              <p className="text-slate-400 text-xs">{bin.label}</p>
            </div>
          </div>
          <p className="text-slate-300 text-sm leading-relaxed">{instruction}</p>
        </motion.div>
      )}
    </motion.div>
  )
=======
// src/components/BinRecommendationPanel.jsx
import { motion } from "framer-motion";
import { playAudio } from "../utils/api";
import { useState } from "react";

const BINS = [
  { key:"Wet",      color:"#22c55e", icon:"🟢", label:"Green",  desc:"Organic / Wet" },
  { key:"Dry",      color:"#3b82f6", icon:"🔵", label:"Blue",   desc:"Recyclable / Dry" },
  { key:"Hazardous",color:"#ef4444", icon:"🔴", label:"Red",    desc:"Hazardous" },
  { key:"General",  color:"#6b7280", icon:"⚫", label:"Black",  desc:"General Waste" },
];

function BinIcon({ bin, active }) {
  return (
    <motion.div
      animate={active ? { scale:[1,1.08,1] } : { scale:1 }}
      transition={{ repeat:active?Infinity:0, duration:1.5 }}
      className="flex flex-col items-center gap-2"
    >
      <div className={`relative w-14 h-16 rounded-b-lg rounded-t-sm flex items-end justify-center pb-2
                       transition-all duration-500
                       ${active ? "opacity-100" : "opacity-25 grayscale"}`}
           style={{ backgroundColor: active ? bin.color+"22" : "#0f2040",
                    border: `2px solid ${active ? bin.color : "#1e3a5f"}`,
                    boxShadow: active ? `0 0 20px ${bin.color}55` : "none" }}>
        {/* Lid */}
        <div className="absolute -top-2 w-16 h-2 rounded-sm"
             style={{ backgroundColor: active ? bin.color : "#1e3a5f" }} />
        {/* Recycle symbol */}
        <span className="text-xl">{active ? "♻" : "🗑"}</span>
        {active && (
          <motion.div
            className="absolute inset-0 rounded-b-lg rounded-t-sm"
            animate={{ opacity:[0,0.15,0] }}
            transition={{ repeat:Infinity, duration:1.5 }}
            style={{ backgroundColor: bin.color }}
          />
        )}
      </div>
      <div className="text-center">
        <p className="font-mono text-xs font-bold"
           style={{ color: active ? bin.color : "#374151" }}>{bin.label}</p>
        <p className="font-mono text-xs text-gray-600" style={{fontSize:"10px"}}>{bin.desc}</p>
      </div>
    </motion.div>
  );
}

export default function BinRecommendationPanel({ data }) {
  const { bin, voice } = data;
  const [playing, setPlaying] = useState(false);

  const handleVoice = () => {
    if (!voice?.audio_b64) return;
    setPlaying(true);
    const audio = playAudio(voice.audio_b64);
    if (audio) audio.onended = () => setPlaying(false);
    else setPlaying(false);
  };

  return (
    <motion.div
      initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.3 }}
      className="glass rounded-xl overflow-hidden h-full"
    >
      <div className="px-4 py-3 border-b border-white/5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full animate-pulse"
               style={{ backgroundColor: bin?.hex || "#22c55e" }} />
          <span className="font-display text-xs text-gray-400 tracking-widest uppercase">Bin Recommendation</span>
        </div>
        {voice?.audio_b64 && (
          <button
            onClick={handleVoice}
            className={`px-3 py-1 rounded border font-mono text-xs transition-all
                        ${playing
                          ? "border-neon-blue/50 text-neon-blue bg-neon-blue/10"
                          : "border-gray-700 text-gray-500 hover:border-neon-blue/30 hover:text-neon-blue"}`}
          >
            {playing ? "🔊 Playing..." : "🔈 Voice"}
          </button>
        )}
      </div>

      <div className="p-5">
        {/* Bins row */}
        <div className="flex justify-around items-end mb-6">
          {BINS.map(b => (
            <BinIcon key={b.key} bin={b} active={bin?.color === b.label} />
          ))}
        </div>

        {/* Recommendation box */}
        <motion.div
          initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.6 }}
          className="p-4 rounded-lg border"
          style={{
            backgroundColor: (bin?.hex || "#22c55e")+"11",
            borderColor: (bin?.hex || "#22c55e")+"44",
          }}
        >
          <div className="flex items-center gap-3 mb-2">
            <span className="text-2xl">{BINS.find(b=>b.label===bin?.color)?.icon || "♻"}</span>
            <div>
              <p className="font-display text-sm font-bold" style={{ color: bin?.hex }}>
                {bin?.color} Bin — {bin?.label}
              </p>
              <p className="font-mono text-xs text-gray-500">Recommended disposal</p>
            </div>
          </div>
          <p className="text-sm text-gray-300">{bin?.instruction}</p>
        </motion.div>

        {/* Voice script */}
        {voice?.script && (
          <div className="mt-3 p-3 rounded bg-dark-800/60 border border-white/5">
            <p className="font-mono text-xs text-gray-600 mb-1">Voice Script</p>
            <p className="text-xs text-gray-400 italic leading-relaxed line-clamp-3">
              "{voice.script}"
            </p>
          </div>
        )}
      </div>
    </motion.div>
  );
>>>>>>> 3879e0d (kinda proto?)
}
