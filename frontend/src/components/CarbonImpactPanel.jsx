// src/components/CarbonImpactPanel.jsx
import { motion } from "framer-motion";

export default function CarbonImpactPanel({ data }) {
  const { carbon } = data;
  const dailyPct = Math.min((carbon?.daily_total_g / 2000) * 100, 100);

  return (
    <motion.div
      initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.4 }}
      className="glass rounded-xl overflow-hidden h-full"
    >
      <div className="px-4 py-3 border-b border-white/5 flex items-center gap-2">
        <div className="w-1.5 h-1.5 bg-neon-green rounded-full animate-pulse" />
        <span className="font-display text-xs text-gray-400 tracking-widest uppercase">Carbon Impact</span>
      </div>

      <div className="p-4 space-y-4">
        {/* Big number */}
        <div className="text-center py-2">
          <motion.p
            initial={{ scale:0.5, opacity:0 }}
            animate={{ scale:1, opacity:1 }}
            transition={{ type:"spring", delay:0.4 }}
            className="font-display text-4xl font-black neon-text-green"
          >
            {carbon?.saved_g?.toFixed(0)}
            <span className="text-lg font-normal text-gray-500 ml-1">g</span>
          </motion.p>
          <p className="font-mono text-xs text-gray-500 mt-1">CO₂ saved this scan</p>
        </div>

        {/* Daily total */}
        <div>
          <div className="flex justify-between mb-1.5">
            <span className="font-mono text-xs text-gray-500">Daily total</span>
            <span className="font-mono text-xs text-neon-blue">{carbon?.daily_total_g?.toFixed(0)}g</span>
          </div>
          <div className="h-2 bg-dark-700 rounded-full overflow-hidden">
            <motion.div
              initial={{ width:0 }}
              animate={{ width:`${dailyPct}%` }}
              transition={{ duration:1, delay:0.6 }}
              className="h-full rounded-full"
              style={{ background: "linear-gradient(90deg, var(--neon-green), var(--neon-blue))",
                       boxShadow: "0 0 8px rgba(0,255,135,0.5)" }}
            />
          </div>
          <p className="font-mono text-xs text-gray-700 mt-1 text-right">Goal: 2000g / day</p>
        </div>

        {/* Equivalents */}
        <div>
          <p className="font-mono text-xs text-gray-600 uppercase tracking-wider mb-2">Equivalents</p>
          <div className="grid grid-cols-2 gap-2">
            {carbon?.equivalents?.map((eq, i) => (
              <motion.div
                key={i}
                initial={{ opacity:0, scale:0.9 }}
                animate={{ opacity:1, scale:1 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className="p-2.5 rounded-lg bg-dark-800/60 border border-white/5 flex items-center gap-2"
              >
                <span className="text-lg">{eq.icon}</span>
                <div>
                  <p className="font-display text-sm font-bold text-white">{eq.value}</p>
                  <p className="font-mono text-xs text-gray-600" style={{fontSize:"10px"}}>{eq.label}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
