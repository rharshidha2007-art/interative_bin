// src/components/ImageAnalysisPanel.jsx
import { motion } from "framer-motion";

export default function ImageAnalysisPanel({ data, imageUrl }) {
  const { analysis, inference_latency_ms, model, timestamp } = data;
  const mat = analysis?.primary_material || {};
  const layers = analysis?.composite_layers || [];
  const conf = Math.round((mat.confidence || 0.85) * 100);

  return (
    <motion.div
      initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.1 }}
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
}
