import { motion } from "framer-motion"
import { useEffect, useState } from "react"

export default function CarbonImpactPanel({ data }) {
  const carbon = data?.sustainability?.carbon || {}
  const session = data?.sustainability?.session || {}
  const savedG = carbon.saved_g || 0
  const totalG = session.total_carbon_g || 0
  const equivalents = carbon.equivalents || []
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (savedG === 0) return
    const step = savedG / 50
    let c = 0
    const t = setInterval(() => {
      c = Math.min(c + step, savedG)
      setCount(Math.round(c))
      if (c >= savedG) clearInterval(t)
    }, 20)
    return () => clearInterval(t)
  }, [savedG])

  const dailyPct = Math.min((totalG / 2000) * 100, 100)

  return (
    <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.4}}
      className="glass-card h-full flex flex-col p-5 gap-4">
      <div className="flex items-center justify-between">
        <span className="panel-label">Carbon Impact</span>
        <span className="text-xs text-emerald-400 font-mono">CO₂ OFFSET</span>
      </div>

      {/* Big number or empty state */}
      <div className="text-center py-4 relative">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-28 h-28 rounded-full bg-emerald-500/5 border border-emerald-500/10 animate-pulse"/>
        </div>
        {savedG > 0 ? (
          <div className="relative">
            <motion.span initial={{scale:0.5,opacity:0}} animate={{scale:1,opacity:1}} transition={{type:"spring",delay:0.3}}
              className="text-5xl font-black text-emerald-400 tabular-nums">{count}</motion.span>
            <span className="text-lg text-emerald-400/60 ml-1">g</span>
            <div className="text-slate-400 text-xs font-mono mt-1">CO₂ SAVED THIS SCAN</div>
          </div>
        ) : (
          <div className="relative py-4">
            <div className="text-4xl mb-2">🌱</div>
            <p className="text-slate-400 text-sm font-mono">No scan yet</p>
            <p className="text-slate-600 text-xs mt-1">Capture a waste item to see your carbon impact</p>
          </div>
        )}
      </div>

      {/* Daily progress */}
      <div>
        <div className="flex justify-between text-xs mb-1.5">
          <span className="text-slate-400 font-mono">DAILY TOTAL</span>
          <span className="text-cyan-400 font-mono">{totalG.toFixed(0)}g / 2000g goal</span>
        </div>
        <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
          <motion.div initial={{width:0}} animate={{width:`${dailyPct}%`}} transition={{duration:1,delay:0.6}}
            className="h-full rounded-full"
            style={{background:"linear-gradient(90deg,#10b981,#06b6d4)",boxShadow:"0 0 8px rgba(16,185,129,0.4)"}}/>
        </div>
      </div>

      {/* Equivalents */}
      {savedG > 0 && equivalents.length > 0 ? (
        <div className="grid grid-cols-2 gap-2">
          {equivalents.map((e, i) => (
            <motion.div key={i} initial={{opacity:0,scale:0.9}} animate={{opacity:1,scale:1}} transition={{delay:0.5+i*0.1}}
              className="bg-slate-800/50 rounded-lg p-2.5 border border-white/5 flex items-center gap-2">
              <span className="text-lg">{e.icon}</span>
              <span className="text-slate-300 text-xs">{e.text}</span>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="bg-slate-800/30 rounded-xl p-4 text-center border border-white/5">
          <p className="text-slate-500 text-xs font-mono">Scan a waste item to see</p>
          <p className="text-slate-500 text-xs font-mono">real-world carbon equivalents</p>
          <div className="flex justify-center gap-3 mt-3 text-xl">
            <span title="Phone charging">📱</span>
            <span title="Car km saved">🚗</span>
            <span title="Trees">🌳</span>
            <span title="Fan hours">💡</span>
          </div>
        </div>
      )}
    </motion.div>
  )
}
