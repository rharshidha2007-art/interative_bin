import { useRef, useEffect, useState } from "react"

export default function CameraPage({ onCapture }) {
  const videoRef = useRef(null)
  const canvasRef = useRef(null)
  const [stream, setStream] = useState(null)
  const [ready, setReady] = useState(false)
  const [flash, setFlash] = useState(false)

  useEffect(() => {
    startCamera()
    return () => { if (stream) stream.getTracks().forEach(t => t.stop()) }
  }, [])

  const startCamera = async () => {
    try {
      const s = await navigator.mediaDevices.getUserMedia({ video: { width:{ideal:1280}, height:{ideal:720}, facingMode:"environment" }, audio:false })
      videoRef.current.srcObject = s
      setStream(s)
      setReady(true)
    } catch { setReady(false) }
  }

  const capture = () => {
    if (!ready) return
    const video = videoRef.current
    const canvas = canvasRef.current
    canvas.width = video.videoWidth; canvas.height = video.videoHeight
    canvas.getContext("2d").drawImage(video, 0, 0)
    setFlash(true)
    setTimeout(() => setFlash(false), 300)
    canvas.toBlob(blob => {
      const url = URL.createObjectURL(blob)
      onCapture(blob, url)
    }, "image/jpeg", 0.92)
  }

  return (
    <div className="min-h-screen bg-[#030712] flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 opacity-10" style={{backgroundImage:"linear-gradient(rgba(6,182,212,0.3) 1px,transparent 1px),linear-gradient(90deg,rgba(6,182,212,0.3) 1px,transparent 1px)",backgroundSize:"40px 40px"}} />
      {/* Glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl" />

      {/* Header */}
      <div className="relative z-10 mb-8 text-center">
        <div className="flex items-center justify-center gap-3 mb-2">
          <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
          <span className="text-cyan-400/60 text-xs tracking-[0.3em] uppercase font-mono">Interactive Bin</span>
          <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
        </div>
        <h1 className="text-4xl font-black text-white tracking-tight" style={{fontFamily:"'Exo 2',sans-serif"}}>
          Vision <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400">Assistant</span>
        </h1>
        <p className="text-slate-400 text-sm mt-2">Point camera at waste item and capture</p>
      </div>

      {/* Camera frame */}
      <div className="relative z-10 w-full max-w-2xl mx-4">
        <div className="relative rounded-2xl overflow-hidden border border-cyan-500/20 shadow-2xl shadow-cyan-500/10">
          {/* Corner brackets */}
          {["top-2 left-2","top-2 right-2","bottom-2 left-2","bottom-2 right-2"].map((pos,i) => (
            <div key={i} className={`absolute ${pos} w-6 h-6 border-cyan-400 z-20`} style={{
              borderTopWidth: i<2 ? 2 : 0, borderBottomWidth: i>=2 ? 2 : 0,
              borderLeftWidth: i%2===0 ? 2 : 0, borderRightWidth: i%2===1 ? 2 : 0,
              borderRadius: i===0?"4px 0 0 0":i===1?"0 4px 0 0":i===2?"0 0 0 4px":"0 0 4px 0"
            }} />
          ))}
          {/* Scan line */}
          <div className="absolute inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent z-20 animate-bounce" style={{top:"50%",animationDuration:"3s"}} />
          {/* Flash overlay */}
          {flash && <div className="absolute inset-0 bg-white z-30 opacity-60 transition-opacity" />}
          <video ref={videoRef} autoPlay playsInline muted className="w-full aspect-video object-cover bg-slate-950" />
          {/* Grid overlay */}
          <div className="absolute inset-0 pointer-events-none" style={{backgroundImage:"linear-gradient(rgba(6,182,212,0.05) 1px,transparent 1px),linear-gradient(90deg,rgba(6,182,212,0.05) 1px,transparent 1px)",backgroundSize:"80px 80px"}} />
          {/* LIVE badge */}
          <div className="absolute top-4 left-4 flex items-center gap-2 bg-black/50 backdrop-blur-sm px-3 py-1.5 rounded-full border border-red-500/30">
            <div className="w-2 h-2 bg-red-400 rounded-full animate-pulse" />
            <span className="text-red-400 text-xs font-mono">LIVE</span>
          </div>
          {/* AI badge */}
          <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm px-3 py-1.5 rounded-full border border-cyan-500/30">
            <span className="text-cyan-400 text-xs font-mono">AI READY</span>
          </div>
        </div>

        {/* Capture button */}
        <div className="flex justify-center mt-8">
          <button onClick={capture} disabled={!ready}
            className="relative group w-20 h-20 rounded-full bg-gradient-to-br from-cyan-500 to-emerald-500 shadow-lg shadow-cyan-500/30 hover:shadow-cyan-500/50 transition-all duration-300 hover:scale-105 active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed">
            <div className="absolute inset-1 rounded-full border-2 border-white/30" />
            <div className="absolute inset-3 rounded-full bg-white/10 flex items-center justify-center">
              <div className="w-8 h-8 rounded-full bg-white/90" />
            </div>
            {/* Pulse rings */}
            <div className="absolute inset-0 rounded-full border-2 border-cyan-400/40 animate-ping group-hover:border-cyan-400/60" />
          </button>
        </div>
        <p className="text-center text-slate-500 text-xs mt-4 font-mono">PRESS TO SCAN WASTE ITEM</p>
      </div>

      <canvas ref={canvasRef} className="hidden" />
    </div>
  )
}
