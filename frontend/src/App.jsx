// src/App.jsx
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import CameraPage    from "./pages/CameraPage";
import DashboardPage from "./pages/DashboardPage";

export default function App() {
  const [page, setPage]       = useState("camera");
  const [result, setResult]   = useState(null);
  const [imageUrl, setImageUrl] = useState(null);

  const handleAnalysis = (data, imgUrl) => {
    setResult(data);
    setImageUrl(imgUrl);
    setPage("dashboard");
  };

  const handleReset = () => {
    setPage("camera");
    setResult(null);
    if (imageUrl) URL.revokeObjectURL(imageUrl);
    setImageUrl(null);
  };

  return (
    <AnimatePresence mode="wait">
      {page === "camera" ? (
        <motion.div key="camera" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0,x:-40}} transition={{duration:0.35}}>
          <CameraPage onAnalysis={handleAnalysis} />
        </motion.div>
      ) : (
        <motion.div key="dashboard" initial={{opacity:0,x:40}} animate={{opacity:1,x:0}} exit={{opacity:0}} transition={{duration:0.35}}>
          <DashboardPage data={result} imageUrl={imageUrl} onReset={handleReset} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
