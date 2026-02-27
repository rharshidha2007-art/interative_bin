import { useEffect, useState } from "react"

export default function GamificationPanel({ data }) {
  const session = data?.sustainability?.session || {}
  const badges = session.badges || []
  const score = session.eco_score || 0
  const streak = session.streak || 1
  const items = session.total_items || 0
  const [animScore, setAnimScore] = useState(0)

  useEffect(() => {
    const step = score / 60
    let c = 0
    const t = setInterval(() => {
      c = Math.min(c + step, score)
      setAnimScore(Math.round(c))
      if (c >= score) clearInterval(t)
    }, 16)
    return () => clearInterval(t)
  }, [score])

  const allBadges = [
    {id:"first_scan",label:"First Scan",icon:"🔍",desc:"Scanned first item"},
    {id:"eco_5",label:"Eco Warrior",icon:"🌱",desc:"5 items scanned"},
    {id:"eco_10",label:"Green Champion",icon:"🏆",desc:"10 items scanned"},
    {id:"carbon_1k",label:"Carbon Crusher",icon:"💚",desc:"1kg CO₂ saved"},
    {id:"carbon_5k",label:"Planet Protector",icon:"🌍",desc:"5kg CO₂ saved"},
  ]
  const earnedIds = new Set(badges.map(b => b.id))

  const level = score < 50 ? {name:"Seedling 🌱",next:50} : score < 150 ? {name:"Sprout 🌿",next:150} : score < 300 ? {name:"Tree 🌳",next:300} : {name:"Forest 🌲",next:500}
  const progress = ((score % (level.next)) / level.next) * 100

  return (
    <div className="glass-card h-full flex flex-col p-5 gap-4">
      <div className="flex items-center justify-between">
        <span className="panel-label">Achievements</span>
        <span className="text-xs font-mono text-amber-400">{level.name}</span>
      </div>

      {/* Eco score ring */}
      <div className="flex items-center gap-6">
        <div className="relative w-24 h-24 flex-shrink-0">
          <svg className="w-24 h-24 -rotate-90" viewBox="0 0 96 96">
            <circle cx="48" cy="48" r="40" fill="none" stroke="#1e293b" strokeWidth="8" />
            <circle cx="48" cy="48" r="40" fill="none" stroke="url(#scoreGrad)" strokeWidth="8"
              strokeDasharray={`${2*Math.PI*40}`} strokeDashoffset={`${2*Math.PI*40*(1-progress/100)}`}
              strokeLinecap="round" className="transition-all duration-1000" />
            <defs>
              <linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#06b6d4" />
                <stop offset="100%" stopColor="#10b981" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl font-black text-white">{animScore}</span>
            <span className="text-xs text-slate-400 font-mono">ECO</span>
          </div>
        </div>

        <div className="flex-1 space-y-3">
          <div className="flex gap-4">
            <div className="text-center">
              <div className="text-2xl font-black text-cyan-400">{streak}</div>
              <div className="text-xs text-slate-400 font-mono">STREAK 🔥</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-black text-emerald-400">{items}</div>
              <div className="text-xs text-slate-400 font-mono">SCANNED</div>
            </div>
          </div>
          {/* Level progress */}
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-400">Progress to next level</span>
              <span className="text-cyan-400 font-mono">{score}/{level.next}</span>
            </div>
            <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-cyan-500 to-emerald-500 rounded-full transition-all duration-1000" style={{width:`${progress}%`}} />
            </div>
          </div>
        </div>
      </div>

      {/* Badges */}
      <div>
        <div className="text-xs text-slate-400 font-mono mb-3">BADGES</div>
        <div className="grid grid-cols-5 gap-2">
          {allBadges.map(b => {
            const earned = earnedIds.has(b.id)
            return (
              <div key={b.id} title={b.desc}
                className={`flex flex-col items-center gap-1 p-2 rounded-xl border transition-all ${earned ? "bg-amber-500/10 border-amber-500/30" : "bg-slate-800/30 border-white/5 grayscale opacity-30"}`}>
                <span className="text-xl">{b.icon}</span>
                <span className="text-xs text-center leading-tight" style={{color: earned ? "#fbbf24" : "#6b7280", fontSize:"9px"}}>{b.label}</span>
              </div>
            )
          })}
        </div>
      </div>

      {/* New badge notification */}
      {badges.length > 0 && (
        <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-3 flex items-center gap-3">
          <span className="text-2xl">{badges[badges.length-1]?.icon}</span>
          <div>
            <div className="text-amber-400 text-xs font-bold">NEW BADGE EARNED!</div>
            <div className="text-slate-300 text-xs">{badges[badges.length-1]?.label}</div>
          </div>
        </div>
      )}
    </div>
  )
}
