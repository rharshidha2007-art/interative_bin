import { useState } from "react"

const tabs = ["Overview","Harm","Reuse Ideas"]

export default function WasteInfoPanel({ data }) {
  const a = data?.analysis || {}
  const [tab, setTab] = useState(0)

  return (
    <div className="glass-card h-full flex flex-col p-5 gap-4">
      <div className="flex items-center justify-between">
        <span className="panel-label">Waste Intelligence</span>
        <span className="text-xs text-slate-500 font-mono">{a.waste_category?.sub_category || "–"}</span>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-slate-900/50 rounded-lg p-1">
        {tabs.map((t, i) => (
          <button key={t} onClick={() => setTab(i)}
            className={`flex-1 py-1.5 rounded-md text-xs font-mono transition-all duration-200 ${tab===i ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/20" : "text-slate-400 hover:text-slate-300"}`}>
            {t}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto space-y-3">
        {tab === 0 && (
          <>
            {/* Sustainability fact */}
            <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4">
              <div className="text-emerald-400 text-xs font-mono mb-2">💡 SUSTAINABILITY FACT</div>
              <p className="text-slate-200 text-sm leading-relaxed">{a.sustainability_fact || "–"}</p>
            </div>
            {/* Disposal guidance */}
            <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4">
              <div className="text-blue-400 text-xs font-mono mb-2">✅ DISPOSAL GUIDANCE</div>
              <p className="text-slate-200 text-sm leading-relaxed">{a.disposal_guidance || "–"}</p>
            </div>
            {/* Waste category reason */}
            <div className="bg-slate-800/50 rounded-xl p-4">
              <div className="text-slate-400 text-xs font-mono mb-2">🏷 CLASSIFICATION REASON</div>
              <p className="text-slate-300 text-sm leading-relaxed">{a.waste_category?.reason || "–"}</p>
            </div>
          </>
        )}

        {tab === 1 && (
          <>
            <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4">
              <div className="text-red-400 text-xs font-mono mb-2">☠️ ENVIRONMENTAL HARM</div>
              <p className="text-slate-200 text-sm leading-relaxed">{a.harm_explanation || "–"}</p>
            </div>
            <div className="bg-orange-500/10 border border-orange-500/20 rounded-xl p-4">
              <div className="text-orange-400 text-xs font-mono mb-2">⚠️ WRONG BIN CONSEQUENCES</div>
              <p className="text-slate-200 text-sm leading-relaxed">{a.disposal_disadvantages || "–"}</p>
            </div>
          </>
        )}

        {tab === 2 && (
          <div className="space-y-2">
            <div className="text-slate-400 text-xs font-mono mb-3">♻️ BEFORE YOU THROW — REUSE IDEAS</div>
            {(a.reuse_ideas || []).map((idea, i) => (
              <div key={i} className="flex items-start gap-3 bg-slate-800/40 rounded-xl p-3 border border-white/5">
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-cyan-500 to-emerald-500 flex items-center justify-center text-xs font-bold text-white flex-shrink-0 mt-0.5">{i+1}</div>
                <p className="text-slate-200 text-sm">{idea}</p>
              </div>
            ))}
            {(!a.reuse_ideas || a.reuse_ideas.length === 0) && <p className="text-slate-500 text-sm">No reuse ideas available.</p>}
          </div>
        )}
      </div>
    </div>
  )
}
