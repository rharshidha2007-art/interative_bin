// src/pages/ScannerPage.jsx

import { useRef, useState } from "react";
import { analyzeWasteImage } from "../utils/claudeVision";
import DetectionResult from "../components/DetectionResult";
import ScanHistory from "../components/ScanHistory";

export default function ScannerPage() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  const [capturedImage, setCapturedImage] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [history, setHistory] = useState([]);
  const [activeTab, setActiveTab] = useState("scan");
  const [cameraStarted, setCameraStarted] = useState(false);

  // Start webcam
  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      videoRef.current.srcObject = stream;
      setCameraStarted(true);
      setError(null);
    } catch (err) {
      setError("Camera access denied. Please allow camera permission.");
    }
  };

  // Capture frame
  const captureImage = () => {
    const canvas = canvasRef.current;
    const video = videoRef.current;
    if (!video || !video.videoWidth) {
      setError("Please start the camera first.");
      return;
    }
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext("2d").drawImage(video, 0, 0);
    const dataUrl = canvas.toDataURL("image/jpeg");
    setCapturedImage(dataUrl);
    setResult(null);
    setError(null);
  };

  // Analyze with Claude
  const analyzeImage = async () => {
    if (!capturedImage) return;
    setLoading(true);
    setError(null);

    try {
      // Strip base64 header
      const base64 = capturedImage.split(",")[1];
      const analysisResult = await analyzeWasteImage(base64);
      setResult(analysisResult);

      // Save to history
      const newScan = {
        image: capturedImage,
        result: analysisResult,
        timestamp: new Date().toLocaleString(),
      };
      setHistory((prev) => [newScan, ...prev]);
    } catch (err) {
      setError("Analysis failed: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  // Reset scan
  const resetScan = () => {
    setCapturedImage(null);
    setResult(null);
    setError(null);
  };

  return (
    <div style={{
      maxWidth: "480px",
      margin: "0 auto",
      background: "#0f172a",
      minHeight: "100vh",
      color: "#e2e8f0",
      fontFamily: "sans-serif"
    }}>

      {/* Header */}
      <div style={{
        padding: "20px 24px",
        borderBottom: "1px solid #1e293b",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        background: "#0f172a",
        position: "sticky",
        top: 0,
        zIndex: 10
      }}>
        <div>
          <h1 style={{ margin: 0, fontSize: "22px", color: "#4ade80", fontWeight: "bold" }}>
            ♻️ Ecodel
          </h1>
          <p style={{ margin: 0, fontSize: "11px", color: "#475569" }}>Vision AI for Smart Waste</p>
        </div>
        <div style={{
          background: "#1e293b",
          padding: "6px 12px",
          borderRadius: "20px",
          fontSize: "12px",
          color: "#4ade80",
          border: "1px solid #4ade8033"
        }}>
          Claude AI
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", borderBottom: "1px solid #1e293b" }}>
        {["scan", "history"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              flex: 1,
              padding: "14px",
              background: "none",
              border: "none",
              color: activeTab === tab ? "#4ade80" : "#64748b",
              borderBottom: activeTab === tab ? "2px solid #4ade80" : "2px solid transparent",
              cursor: "pointer",
              fontWeight: "bold",
              fontSize: "14px",
              transition: "all 0.2s"
            }}
          >
            {tab === "scan" ? "📷 Scan" : `📋 History (${history.length})`}
          </button>
        ))}
      </div>

      {/* ── SCAN TAB ── */}
      {activeTab === "scan" && (
        <div style={{ padding: "16px" }}>

          {/* Camera feed */}
          <div style={{
            position: "relative",
            borderRadius: "14px",
            overflow: "hidden",
            background: "#1e293b",
            minHeight: "220px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
          }}>
            <video
              ref={videoRef}
              autoPlay
              playsInline
              style={{
                width: "100%",
                display: "block",
                borderRadius: "14px"
              }}
            />
            {!cameraStarted && (
              <div style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                color: "#475569"
              }}>
                <div style={{ fontSize: "48px", marginBottom: "8px" }}>📷</div>
                <p style={{ margin: 0, fontSize: "14px" }}>Camera not started</p>
              </div>
            )}
          </div>

          <canvas ref={canvasRef} style={{ display: "none" }} />

          {/* Camera buttons */}
          <div style={{ display: "flex", gap: "10px", marginTop: "12px" }}>
            <button
              onClick={startCamera}
              style={{
                flex: 1,
                padding: "13px",
                background: "#1e293b",
                color: "#e2e8f0",
                border: "1px solid #334155",
                borderRadius: "10px",
                cursor: "pointer",
                fontWeight: "bold",
                fontSize: "14px"
              }}
            >
              {cameraStarted ? "🔄 Restart" : "📷 Start Camera"}
            </button>
            <button
              onClick={captureImage}
              style={{
                flex: 1,
                padding: "13px",
                background: "#4ade80",
                color: "#000",
                border: "none",
                borderRadius: "10px",
                cursor: "pointer",
                fontWeight: "bold",
                fontSize: "14px"
              }}
            >
              ⚡ Capture
            </button>
          </div>

          {/* Captured image preview */}
          {capturedImage && (
            <div style={{ marginTop: "16px" }}>
              <div style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "8px"
              }}>
                <span style={{ color: "#94a3b8", fontSize: "13px" }}>Captured Frame</span>
                <button
                  onClick={resetScan}
                  style={{
                    background: "none",
                    border: "none",
                    color: "#64748b",
                    cursor: "pointer",
                    fontSize: "13px"
                  }}
                >
                  ✕ Clear
                </button>
              </div>
              <img
                src={capturedImage}
                alt="captured"
                style={{
                  width: "100%",
                  borderRadius: "12px",
                  objectFit: "cover",
                  border: "1px solid #1e293b"
                }}
              />
              <button
                onClick={analyzeImage}
                disabled={loading}
                style={{
                  width: "100%",
                  marginTop: "10px",
                  padding: "15px",
                  background: loading ? "#334155" : "linear-gradient(135deg, #6366f1, #8b5cf6)",
                  color: "#fff",
                  border: "none",
                  borderRadius: "10px",
                  cursor: loading ? "not-allowed" : "pointer",
                  fontWeight: "bold",
                  fontSize: "15px",
                  transition: "opacity 0.2s"
                }}
              >
                {loading ? "🔄 Analyzing with Claude AI..." : "🤖 Analyze Waste"}
              </button>
            </div>
          )}

          {/* Error message */}
          {error && (
            <div style={{
              marginTop: "12px",
              padding: "12px 16px",
              background: "#450a0a",
              borderRadius: "10px",
              color: "#fca5a5",
              fontSize: "13px",
              border: "1px solid #7f1d1d"
            }}>
              ❌ {error}
            </div>
          )}

          {/* Detection Result */}
          {result && <DetectionResult result={result} />}
        </div>
      )}

      {/* ── HISTORY TAB ── */}
      {activeTab === "history" && <ScanHistory history={history} />}
    </div>
  );
}
