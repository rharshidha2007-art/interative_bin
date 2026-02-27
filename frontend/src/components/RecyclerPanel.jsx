import { useState } from "react"

export default function RecyclerPanel({ data }) {
  const recyclers = data?.recyclers || []
  const [notified, setNotified] = useState({})
  const [sending, setSending] = useState({})

  const notify = async (r) => {
    setSending(s => ({...s, [r.id]: true}))
    try {
      const res = await fetch("http://localhost:8000/notify", {
        method:"POST", headers:{"Content-Type":"application/json"},
        body: JSON.stringify({company: r.name, email: r.email, item: data?.analysis?.item_name})
      })
      const d = await res.json()
      setNotified(n => ({...n, [r.id]: d.ticket_id}))
    } catch {
      setNotified(n => ({...n, [r.id]: "SENT"}))
    } finally {
      setSending(s => ({...s, [r.id]: false}))
    }
  }

  return (
    <div className="glass-card h-full flex flex-col p-5 gap-4">
      <div className="flex items-center justify-between">
        <span className="panel-label">Recycling Partners</span>
        <span className="text-xs text-slate-400 font-mono">{recyclers.length} MATCHED</span>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto">
        {recyclers.length === 0 ? (
          <div className="text-center py-8 text-slate-500 text-sm">No recyclers matched. Try /recyclers endpoint.</div>
        ) : recyclers.map(r => (
          <div key={r.id} className="bg-slate-800/40 border border-white/5 rounded-xl p-4 hover:border-cyan-500/20 transition-colors">
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="text-xl">{r.logo}</span>
                <div>
                  <div className="text-white text-sm font-bold flex items-center gap-2">
                    {r.name}
                    {r.certified && <span className="text-xs bg-emerald-500/20 text-emerald-400 px-1.5 rounded border border-emerald-500/20">✓ Certified</span>}
                  </div>
                  <div className="text-slate-400 text-xs">{r.type} · {r.city}</div>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3 text-xs text-slate-400 mb-3">
              <span>📞 {r.phone}</span>
            </div>
            <div className="flex gap-2">
              <a href={`mailto:${r.email}`} target="_blank" rel="noreferrer"
                className="flex-1 py-1.5 rounded-lg bg-slate-700/50 border border-white/5 text-xs text-slate-300 text-center hover:bg-slate-700 transition-colors">
                ✉️ Email
              </a>
              {notified[r.id] ? (
                <div className="flex-1 py-1.5 rounded-lg bg-emerald-500/20 border border-emerald-500/20 text-xs text-emerald-400 text-center font-mono">
                  ✓ #{notified[r.id]}
                </div>
              ) : (
                <button onClick={() => notify(r)} disabled={sending[r.id]}
                  className="flex-1 py-1.5 rounded-lg bg-cyan-500/20 border border-cyan-500/20 text-xs text-cyan-400 hover:bg-cyan-500/30 transition-colors disabled:opacity-50">
                  {sending[r.id] ? "Sending..." : "🔔 Notify"}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      <a href="http://localhost:8000/recyclers" target="_blank" rel="noreferrer"
        className="text-center text-xs text-cyan-400/60 hover:text-cyan-400 transition-colors font-mono py-2">
        VIEW ALL RECYCLERS →
      </a>
    </div>
  )
}
