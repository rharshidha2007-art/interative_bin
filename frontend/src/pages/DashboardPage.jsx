<<<<<<< HEAD
import { motion } from "framer-motion"
import ImageAnalysisPanel     from "../components/ImageAnalysisPanel"
import WasteInfoPanel         from "../components/WasteInfoPanel"
import BinRecommendationPanel from "../components/BinRecommendationPanel"
import RecyclerPanel          from "../components/RecyclerPanel"
import GamificationPanel      from "../components/GamificationPanel"
import MetadataPanel          from "../components/MetadataPanel"
import CarbonImpactPanel      from "../components/CarbonImpactPanel"

export default function DashboardPage({ data, image, onRescan }) {
  const bin = data?.sustainability?.bin || {}
  const session = data?.sustainability?.session || {}
  const imgSrc = image?.url || null

  return (
    <div className="min-h-screen bg-[#030712] text-white overflow-x-hidden" style={{fontFamily:"'Exo 2',sans-serif"}}>
      {/* Ambient background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-cyan-500/3 rounded-full blur-3xl"/>
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-emerald-500/3 rounded-full blur-3xl"/>
        <div className="absolute inset-0 opacity-[0.03]" style={{backgroundImage:"linear-gradient(rgba(6,182,212,0.5) 1px,transparent 1px),linear-gradient(90deg,rgba(6,182,212,0.5) 1px,transparent 1px)",backgroundSize:"50px 50px"}}/>
      </div>

      {/* Navbar */}
      <motion.nav initial={{opacity:0,y:-20}} animate={{opacity:1,y:0}}
        className="relative z-10 border-b border-white/5 bg-black/30 backdrop-blur-xl px-6 py-4">
        <div className="max-w-[1600px] mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-emerald-500 flex items-center justify-center text-sm">♻️</div>
            <span className="font-black text-lg tracking-tight">Interactive <span className="text-cyan-400">Bin</span></span>
            <span className="text-xs text-slate-500 font-mono bg-slate-800/50 px-2 py-0.5 rounded">Vision AI</span>
          </div>
          <div className="flex items-center gap-4">
            {/* Live stats */}
            <div className="hidden md:flex items-center gap-3 bg-slate-800/40 rounded-lg px-3 py-2 border border-white/5">
              <span className="text-xs text-slate-400 font-mono">ECO SCORE</span>
              <span className="text-amber-400 font-bold text-sm">{session.eco_score || 0}</span>
              <div className="w-px h-4 bg-slate-700"/>
              <span className="text-xs text-slate-400 font-mono">CO₂</span>
              <span className="text-emerald-400 font-mono text-sm">{(session.total_carbon_g||0).toFixed(0)}g</span>
            </div>
            {bin.color && (
              <div className="px-3 py-1.5 rounded-lg border font-mono text-xs font-bold flex items-center gap-2"
                style={{borderColor:`${bin.hex}44`,color:bin.hex,background:`${bin.hex}11`}}>
                <div className="w-2 h-2 rounded-full animate-pulse" style={{backgroundColor:bin.hex}}/>
                {bin.color} Bin
              </div>
            )}
            <button onClick={onRescan}
              className="px-4 py-2 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm hover:bg-cyan-500/20 transition-colors font-mono">
              ↺ NEW SCAN
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Dashboard Grid */}
      <div className="relative z-10 max-w-[1600px] mx-auto p-4 lg:p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">

          {/* Row 1 */}
          <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.1}} className="xl:row-span-2">
            <ImageAnalysisPanel data={data} imageUrl={imgSrc}/>
          </motion.div>
          <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.2}}>
            <WasteInfoPanel data={data}/>
          </motion.div>
          <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.3}}>
            <BinRecommendationPanel data={data}/>
          </motion.div>

          {/* Row 2 */}
          <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.4}}>
            <CarbonImpactPanel data={data}/>
          </motion.div>
          <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.5}}>
            <GamificationPanel data={data}/>
          </motion.div>

          {/* Row 3 */}
          <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.6}}>
            <RecyclerPanel data={data}/>
          </motion.div>

          {/* Full width metadata */}
          <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.7}} className="md:col-span-2 xl:col-span-3">
            <MetadataPanel data={data} imgSrc={imgSrc}/>
          </motion.div>

        </div>
      </div>
    </div>
  )
=======
// src/pages/DashboardPage.jsx
import { motion } from "framer-motion";
import { useEffect } from "react";
import ImageAnalysisPanel    from "../components/ImageAnalysisPanel";
import WasteInfoPanel        from "../components/WasteInfoPanel";
import BinRecommendationPanel from "../components/BinRecommendationPanel";
import RecyclerPanel         from "../components/RecyclerPanel";
import GamificationPanel     from "../components/GamificationPanel";
import MetadataPanel         from "../components/MetadataPanel";
import CarbonImpactPanel     from "../components/CarbonImpactPanel";
import { playAudio }         from "../utils/api";

export default function DashboardPage({ data, imageUrl, onReset }) {
  useEffect(() => {
    if (data?.voice?.audio_b64) setTimeout(() => playAudio(data.voice.audio_b64), 1000);
  }, [data]);

  return (
    <div className="min-h-screen grid-bg p-4 md:p-6 relative overflow-hidden">
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-neon-green/3 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-neon-blue/3 rounded-full blur-3xl" />
        <div className="absolute top-1/2 right-0 w-48 h-48 bg-neon-purple/3 rounded-full blur-3xl" />
      </div>

      <motion.header
        initial={{ opacity:0, y:-20 }} animate={{ opacity:1, y:0 }}
        className="relative z-10 flex items-center justify-between mb-6"
      >
        <div className="flex items-center gap-3">
          <span className="text-xl animate-float">🗑️</span>
          <div>
            <h1 className="font-display text-lg font-bold tracking-widest neon-text-green uppercase">Interactive Bin</h1>
            <p className="font-mono text-xs text-gray-600">Vision Waste Assistant</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 glass rounded-lg">
            <span className="font-mono text-xs text-gray-500">Score</span>
            <span className="font-display text-sm font-bold text-neon-amber">{data.gamification?.eco_score?.toLocaleString()}</span>
            <span className="text-gray-700 mx-1">|</span>
            <span className="font-mono text-xs text-gray-500">CO₂</span>
            <span className="font-mono text-xs text-neon-green">{data.carbon?.daily_total_g?.toFixed(0)}g</span>
          </div>
          <div className="px-3 py-1.5 rounded-lg border font-mono text-xs font-bold flex items-center gap-2"
               style={{ borderColor: data.bin?.hex+"44", color: data.bin?.hex, background: data.bin?.hex+"11" }}>
            <div className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: data.bin?.hex }} />
            {data.bin?.color} Bin
          </div>
          <button onClick={onReset}
            className="px-4 py-2 border border-gray-700 text-gray-400 font-mono text-xs tracking-widest uppercase rounded-lg hover:border-neon-green/40 hover:text-neon-green transition-all">
            + New Scan
          </button>
        </div>
      </motion.header>

      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        <div className="xl:row-span-2"><ImageAnalysisPanel data={data} imageUrl={imageUrl} /></div>
        <div><WasteInfoPanel data={data} /></div>
        <div><BinRecommendationPanel data={data} /></div>
        <div><CarbonImpactPanel data={data} /></div>
        <div><GamificationPanel data={data} /></div>
        <div><RecyclerPanel data={data} /></div>
        <div><MetadataPanel data={data} /></div>
        <motion.div
          initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:1 }}
          className="md:col-span-2 xl:col-span-1 glass rounded-xl p-4 flex items-center justify-between"
        >
          <div>
            <p className="font-display text-xs text-gray-500 uppercase tracking-widest">Session Summary</p>
            <p className="font-mono text-xs text-gray-400 mt-0.5">
              {data.gamification?.total_items} scans · {(data.gamification?.total_carbon_g/1000).toFixed(2)}kg CO₂ saved · {data.gamification?.streak}d streak
            </p>
          </div>
          <div className="flex gap-2">
            {data.gamification?.earned_badges?.slice(0,3).map((b,i) => (
              <span key={i} className="text-lg" title={b.name}>{b.icon}</span>
            ))}
          </div>
        </motion.div>
      </div>

      <footer className="relative z-10 mt-6 text-center">
        <p className="font-mono text-xs text-gray-800">Powered by Featherless AI · ElevenLabs · FastAPI</p>
      </footer>
    </div>
  );
>>>>>>> 3879e0d (kinda proto?)
}
