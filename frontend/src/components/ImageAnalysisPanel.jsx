import { motion } from "framer-motion"

export default function ImageAnalysisPanel({ data, imageUrl }) {
  const analysis = data?.analysis || {}
  const mat = analysis.primary_material || {}
  const layers = analysis.composite_layers?.layers || []
  const conf = mat.confidence_pct || 85

  return (
    <motion.div
      initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.1 }}
      className="glass-card h-full flex flex-col p-5 gap-4"
    >
      <div className="flex items-center justify-between">
        <span className="panel-label">Material Analysis</span>
        <span className="text-xs font-mono text-slate-500">{analysis._latency_ms ? `${analysis._latency_ms}ms` : "–"}</span>
      </div>

      {/* Image */}
      <div className="relative rounded-xl overflow-hidden bg-slate-950" style={{aspectRatio:"16/9"}}>
        {imageUrl && <img src={imageUrl} alt="captured" className="w-full h-full object-cover" />}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
        <div className="absolute bottom-3 left-3 right-3">
          <p className="text-white font-bold text-sm">{analysis.item_name || "Detected Item"}</p>
          <p className="text-slate-300 text-xs">{mat.name} · {mat.subtype}</p>
        </div>
        {analysis.recyclable !== undefined && (
          <div className={`absolute top-3 right-3 px-2 py-1 rounded-full text-xs font-bold ${analysis.recyclable ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30" : "bg-red-500/20 text-red-400 border border-red-500/30"}`}>
            {analysis.recyclable ? "♻ Recyclable" : "✗ Non-Recyclable"}
          </div>
        )}
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2">
        {[mat.name, mat.subtype, analysis.waste_category?.category].filter(Boolean).map(tag => (
          <span key={tag} className="px-2.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono">{tag}</span>
        ))}
        {analysis.hazard_level && analysis.hazard_level !== "None" && (
          <span className="px-2.5 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-mono">⚠ {analysis.hazard_level} Hazard</span>
        )}
      </div>

      {/* Confidence */}
      <div>
        <div className="flex justify-between text-xs mb-1.5">
          <span className="text-slate-400 font-mono">CONFIDENCE</span>
          <span className="text-emerald-400 font-mono font-bold">{conf}%</span>
        </div>
        <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
          <motion.div initial={{width:0}} animate={{width:`${conf}%`}} transition={{duration:1, delay:0.5}}
            className="h-full bg-gradient-to-r from-cyan-500 to-emerald-500 rounded-full" />
        </div>
      </div>

      {/* Composite layers */}
      {layers.length > 0 && (
        <div className="border border-amber-500/20 rounded-xl p-3 bg-amber-500/5">
          <div className="text-amber-400 text-xs font-mono mb-2">⚡ COMPOSITE LAYERS</div>
          {layers.map((l, i) => (
            <div key={i} className="flex items-center justify-between text-xs py-1.5 border-b border-white/5 last:border-0">
              <span className="text-slate-300">{l.name || l.layer}</span>
              <div className="flex items-center gap-2">
                <span className="text-slate-400">{l.material}</span>
                <span className={`px-1.5 py-0.5 rounded text-xs ${l.separable ? "bg-emerald-500/20 text-emerald-400" : "bg-red-500/20 text-red-400"}`}>
                  {l.separable ? "Sep." : "Fused"}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </motion.div>
  )
}
