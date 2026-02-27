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
}
