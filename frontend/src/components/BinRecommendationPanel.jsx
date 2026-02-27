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
}
