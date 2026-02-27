import { useEffect, useState } from "react"

export default function CarbonPanel({ data }) {
  const carbon = data?.sustainability?.carbon || {}
  const session = data?.sustainability?.session || {}
  const [count, setCount] = useState(0)

  useEffect(() => {
    const target = carbon.saved_g || 0
    const step = target / 50
    let c = 0
    const t = setInterval(() => {
      c = Math.min(c + step, target)
      setCount(Math.round(c))
      if (c >= target) clearInterval(t)
    }, 20)
    return () => clearInterval(t)
  }, [carbon.saved_g])

  const equiv = carbon.equivalents || []
  const sessEquiv = session.equivalents || []

  return (
    <div className="glass-card h-full flex flex-col p-5 gap-4">
      <div className="flex items-center justify-between">
        <span className="panel-label">Carbon Impact</span>
        <span className="text-xs text-emerald-400 font-mono">CO₂ OFFSET</span>
      </div>

      {/* Big number */}
      <div className="text-center py-4 relative">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-32 h-32 rounded-full bg-emerald-500/5 border border-emerald-500/10 animate-pulse" />
        </div>
        <div className="relative">
          <span className="text-5xl font-black text-emerald-400 tabular-nums">{count}</span>
          <span className="text-lg text-emerald-400/60 ml-1">g</span>
          <div className="text-slate-400 text-xs font-mono mt-1">CO₂ SAVED THIS SCAN</div>
        </div>
      </div>

      {/* Equivalents */}
      <div className="grid grid-cols-2 gap-2">
        {equiv.map((e, i) => (
          <div key={i} className="bg-slate-800/50 rounded-lg p-2.5 text-xs border border-white/5">
            <span className="mr-1">{e.icon}</span>
            <span className="text-slate-300">{e.text}</span>
          </div>
        ))}
      </div>

      {/* Session total */}
      <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs text-emerald-400 font-mono">SESSION TOTAL</span>
          <span className="text-emerald-400 font-bold">{session.total_carbon_g?.toFixed(0) || 0}g</span>
        </div>
        <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full transition-all duration-1000"
            style={{width:`${Math.min(100,(session.total_carbon_g||0)/50)}%`}} />
        </div>
        <div className="flex gap-2 mt-3 flex-wrap">
          {sessEquiv.slice(0,2).map((e,i) => (
            <span key={i} className="text-xs text-emerald-400/70">{e.icon} {e.text}</span>
          ))}
        </div>
      </div>
    </div>
  )
}
