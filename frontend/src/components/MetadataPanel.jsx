export default function MetadataPanel({ data }) {
  const a = data?.analysis || {}
  const img = data?.image || {}
  const file = data?.file || {}

  const fields = [
    {label:"Timestamp",      value: data?.received_at ? new Date(data.received_at).toLocaleString() : "–"},
    {label:"Detected Item",  value: a.item_name || "–"},
    {label:"Material",       value: `${a.primary_material?.name || "–"} / ${a.primary_material?.subtype || "–"}`},
    {label:"Waste Category", value: `${a.waste_category?.category || "–"} — ${a.waste_category?.sub_category || "–"}`},
    {label:"Recyclable",     value: a.recyclable === undefined ? "–" : a.recyclable ? "Yes ✓" : "No ✗"},
    {label:"Hazard Level",   value: a.hazard_level || "–"},
    {label:"Image Size",     value: img.width ? `${img.width} × ${img.height} px` : "–"},
    {label:"File Size",      value: file.size_bytes ? `${(file.size_bytes/1024).toFixed(1)} KB` : "–"},
    {label:"Color Mode",     value: img.mode || "–"},
    {label:"AI Model",       value: a._model || "–"},
    {label:"Inference",      value: a._latency_ms ? `${a._latency_ms} ms` : "–"},
    {label:"File Saved As",  value: file.saved_as || "–"},
  ]

  return (
    <div className="glass-card p-5">
      <div className="flex items-center justify-between mb-4">
        <span className="panel-label">Analysis Metadata</span>
        <span className="text-xs text-slate-500 font-mono">SYSTEM LOG</span>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {fields.map(f => (
          <div key={f.label} className="bg-slate-800/40 rounded-xl p-3 border border-white/5">
            <div className="text-xs text-slate-500 font-mono mb-1 truncate">{f.label.toUpperCase()}</div>
            <div className="text-xs text-slate-200 font-medium truncate" title={f.value}>{f.value}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
