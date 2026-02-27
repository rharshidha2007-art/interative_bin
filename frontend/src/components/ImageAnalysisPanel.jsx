<<<<<<< HEAD
import { motion } from "framer-motion"

export default function ImageAnalysisPanel({ data, imageUrl }) {
  const analysis = data?.analysis || {}
  const mat = analysis.primary_material || {}
  const layers = analysis.composite_layers?.layers || []
  const conf = mat.confidence_pct || 85
=======
// src/components/ImageAnalysisPanel.jsx
import { motion } from "framer-motion";

export default function ImageAnalysisPanel({ data, imageUrl }) {
  const { analysis, inference_latency_ms, model, timestamp } = data;
  const mat = analysis?.primary_material || {};
  const layers = analysis?.composite_layers || [];
  const conf = Math.round((mat.confidence || 0.85) * 100);
>>>>>>> 3879e0d (kinda proto?)

  return (
    <motion.div
      initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.1 }}
<<<<<<< HEAD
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
=======
      className="glass rounded-xl overflow-hidden relative corner-tl corner-br h-full"
    >
      {/* Header */}
      <div className="px-4 py-3 border-b border-white/5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 bg-neon-green rounded-full animate-pulse" />
          <span className="font-display text-xs text-gray-400 tracking-widest uppercase">Material Analysis</span>
        </div>
        <span className="font-mono text-xs text-gray-600">{inference_latency_ms}ms</span>
      </div>

      <div className="p-4 space-y-4">
        {/* Captured image */}
        <div className="relative rounded-lg overflow-hidden" style={{aspectRatio:"16/9"}}>
          {imageUrl && (
            <img src={imageUrl} alt="captured" className="w-full h-full object-cover" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 to-transparent" />
          {/* Detected label */}
          <div className="absolute bottom-2 left-2 right-2">
            <p className="font-display text-sm font-bold text-white truncate">
              {analysis?.item_name || "Unknown Item"}
            </p>
            <p className="font-mono text-xs text-gray-400">
              {analysis?.recyclable ? "♻ Recyclable" : "⚠ Non-Recyclable"}
            </p>
          </div>
        </div>

        {/* Material tags */}
        <div className="flex flex-wrap gap-1.5">
          <span className="tag">{mat.name}</span>
          <span className="tag" style={{borderColor:"rgba(0,212,255,0.25)",color:"var(--neon-blue)",background:"rgba(0,212,255,0.08)"}}>
            {mat.subtype}
          </span>
          <span className={`tag ${analysis?.recyclable ? "" : "border-red-500/30 text-red-400 bg-red-500/5"}`}>
            {analysis?.waste_category}
          </span>
        </div>

        {/* Confidence */}
        <div>
          <div className="flex justify-between mb-1">
            <span className="font-mono text-xs text-gray-500">Confidence</span>
            <span className="font-mono text-xs text-neon-green">{conf}%</span>
          </div>
          <div className="h-1.5 bg-dark-700 rounded-full overflow-hidden">
            <motion.div
              initial={{ width:0 }}
              animate={{ width:`${conf}%` }}
              transition={{ duration:1, delay:0.5 }}
              className="h-full conf-bar"
            />
          </div>
        </div>

        {/* Composite layers */}
        {layers.length > 0 && (
          <div>
            <p className="font-mono text-xs text-gray-500 mb-2 uppercase tracking-wider">Composite Layers</p>
            <div className="space-y-1">
              {layers.map((l, i) => (
                <div key={i} className="flex items-center justify-between px-3 py-1.5 rounded bg-dark-800/60 border border-white/5">
                  <span className="font-mono text-xs text-gray-300">{l.layer}</span>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs text-gray-500">{l.material}</span>
                    <span className={`text-xs ${l.separable ? "text-neon-green" : "text-red-400"}`}>
                      {l.separable ? "✓ Sep." : "✗ Fused"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Reuse ideas */}
        {analysis?.reuse_ideas?.length > 0 && (
          <div>
            <p className="font-mono text-xs text-gray-500 mb-2 uppercase tracking-wider">Reuse Ideas</p>
            <div className="flex flex-wrap gap-1">
              {analysis.reuse_ideas.map((idea, i) => (
                <span key={i} className="text-xs px-2 py-0.5 rounded-full border border-neon-blue/20 text-neon-blue/70 bg-neon-blue/5 font-mono">
                  {idea}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
>>>>>>> 3879e0d (kinda proto?)
}
