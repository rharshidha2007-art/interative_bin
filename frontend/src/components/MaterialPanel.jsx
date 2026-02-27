export default function MaterialPanel({ data, imgSrc }) {
  const a = data?.analysis || {}
  const mat = a.primary_material || {}
  const layers = a.composite_layers || {}
  const conf = mat.confidence_pct || 0

  const confColor = conf >= 80 ? "text-emerald-400" : conf >= 60 ? "text-yellow-400" : "text-red-400"
  const confBg = conf >= 80 ? "bg-emerald-400" : conf >= 60 ? "bg-yellow-400" : "bg-red-400"

  return (
    <div className="glass-card h-full flex flex-col gap-4 p-5">
      <div className="flex items-center justify-between">
        <span className="panel-label">Captured Image</span>
        <span className={`text-xs font-mono ${confColor}`}>{mat.confidence || "–"} CONFIDENCE</span>
      </div>

      {/* Image */}
      <div className="relative rounded-xl overflow-hidden border border-white/5 aspect-video bg-slate-950">
        <img src={imgSrc} alt="Captured waste" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-3 left-3 right-3">
          <div className="text-white font-bold text-sm">{a.item_name || "Detected Item"}</div>
          <div className="text-slate-300 text-xs">{mat.name} · {mat.subtype}</div>
        </div>
        {a.recyclable !== undefined && (
          <div className={`absolute top-3 right-3 px-2 py-1 rounded-full text-xs font-bold ${a.recyclable ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30" : "bg-red-500/20 text-red-400 border border-red-500/30"}`}>
            {a.recyclable ? "♻ Recyclable" : "✗ Non-Recyclable"}
          </div>
        )}
      </div>

      {/* Confidence bar */}
      <div>
        <div className="flex justify-between text-xs mb-1.5">
          <span className="text-slate-400 font-mono">MATERIAL CONFIDENCE</span>
          <span className={`font-mono font-bold ${confColor}`}>{conf}%</span>
        </div>
        <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
          <div className={`h-full rounded-full ${confBg} transition-all duration-1000`} style={{width:`${conf}%`,boxShadow:`0 0 8px currentColor`}} />
        </div>
      </div>

      {/* Material tags */}
      <div className="flex flex-wrap gap-2">
        {[mat.name, mat.subtype, a.waste_category?.category].filter(Boolean).map(tag => (
          <span key={tag} className="px-2.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono">{tag}</span>
        ))}
        {a.hazard_level && a.hazard_level !== "None" && (
          <span className="px-2.5 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-mono">⚠ {a.hazard_level} Hazard</span>
        )}
      </div>

      {/* Composite layers */}
      {layers.has_layers && layers.layers?.length > 0 && (
        <div className="border border-amber-500/20 rounded-xl p-3 bg-amber-500/5">
          <div className="text-amber-400 text-xs font-mono mb-2">⚡ COMPOSITE LAYERS DETECTED</div>
          {layers.layers.map((l, i) => (
            <div key={i} className="flex items-center justify-between text-xs py-1.5 border-b border-white/5 last:border-0">
              <span className="text-slate-300">{l.name}</span>
              <div className="flex items-center gap-2">
                <span className="text-slate-400">{l.material}</span>
                <span className={`px-1.5 py-0.5 rounded text-xs ${l.separable ? "bg-emerald-500/20 text-emerald-400" : "bg-red-500/20 text-red-400"}`}>
                  {l.separable ? "Separable" : "Fused"}
                </span>
              </div>
            </div>
          ))}
          {layers.notes && <p className="text-slate-400 text-xs mt-2">{layers.notes}</p>}
        </div>
      )}
    </div>
  )
}
