import { useState } from "react"
<<<<<<< HEAD
import CameraPage from "./pages/CameraPage"
import DashboardPage from "./pages/DashboardPage"

// Mock data for demo mode (when backend is not running)
=======
import { AuthProvider, useAuth } from "./context/AuthContext"
import LoginPage         from "./pages/LoginPage"
import CameraPage        from "./pages/CameraPage"
import DashboardPage     from "./pages/DashboardPage"
import AdminDashboard    from "./pages/AdminDashboard"
import UserDashboard     from "./pages/UserDashboard"
import ScannerPage       from "./pages/ScannerPage"
import LanguageSetupPage from "./pages/LanguageSetupPage"
import SettingsPage      from "./pages/SettingsPage"

// ── Mock data for demo mode (when backend is not running) ─────────────────────
>>>>>>> 3879e0d (kinda proto?)
const MOCK_DATA = {
  status:"success",
  file:{saved_as:"demo.jpg",size_bytes:138000},
  image:{width:1280,height:720,mode:"RGB",format:"JPEG"},
  analysis:{
    item_name:"Plastic Water Bottle",
    primary_material:{name:"Plastic",subtype:"PET Bottle",confidence:"High",confidence_pct:92},
    composite_layers:{has_layers:false,layers:[],notes:""},
    waste_category:{category:"Dry",sub_category:"Recyclable",reason:"PET plastic is widely recyclable in blue bins."},
    harm_explanation:"PET plastic takes 400+ years to decompose. It leaches harmful chemicals into soil and water, threatening aquatic ecosystems and marine life.",
    disposal_disadvantages:"If landfilled it releases microplastics into groundwater. Incineration emits toxic dioxins and greenhouse gases.",
    sustainability_fact:"Recycling one PET bottle saves enough energy to power a 60W lightbulb for 3 hours.",
    reuse_ideas:["Use as a plant watering container","Convert into a DIY bird feeder","Store dry goods like rice or lentils"],
    disposal_guidance:"Rinse thoroughly and place in the Blue recycling bin.",
    recyclable:true,
    hazard_level:"Low",
    _latency_ms:842,
    _model:"mistralai/Pixtral-12B-2409"
  },
  sustainability:{
    bin:{color:"Blue",hex:"#3b82f6",label:"Recyclable / Dry Waste",instruction:"Place in the BLUE bin for recycling."},
    carbon:{
      saved_g:180,saved_kg:0.18,
      equivalents:[
        {icon:"📱",text:"Phone charged 36 times"},
        {icon:"🚗",text:"Car 0.9 km less"},
        {icon:"🌳",text:"3 tree-hours absorbed"},
        {icon:"💡",text:"Fan 225 min saved"}
      ]
    },
    session:{
      total_carbon_g:540,total_carbon_kg:0.54,total_items:3,
      eco_score:72,streak:4,
      badges:[{id:"first_scan",label:"First Scan",icon:"🔍",earned_at:"2026-02-27T00:00:00Z"}],
      equivalents:[
        {icon:"📱",text:"Phone charged 108 times"},
        {icon:"🚗",text:"Car 2.6 km less"},
        {icon:"🌳",text:"9 tree-hours absorbed"},
        {icon:"💡",text:"Fan 675 min saved"}
      ]
    }
  },
  recyclers:[
    {id:1,name:"EcoRecycle India",type:"Plastic & Metal",city:"Coimbatore",phone:"+91-422-123456",email:"info@ecorecycle.in",certified:true,logo:"♻️"},
    {id:5,name:"OrganicLoop",type:"Organic & Wet Waste",city:"Coimbatore",phone:"+91-422-654321",email:"hello@organicloop.in",certified:true,logo:"🌱"}
  ],
  received_at: new Date().toISOString()
}

<<<<<<< HEAD
=======
// ── Analyzing spinner ─────────────────────────────────────────────────────────
>>>>>>> 3879e0d (kinda proto?)
function AnalyzingScreen() {
  return (
    <div className="min-h-screen bg-[#030712] flex items-center justify-center">
      <div className="text-center">
        <div className="relative w-24 h-24 mx-auto mb-8">
          <div className="absolute inset-0 rounded-full border-2 border-cyan-500/30 animate-ping" />
          <div className="absolute inset-2 rounded-full border-2 border-cyan-400/50 animate-spin" style={{animationDuration:"2s"}} />
          <div className="absolute inset-4 rounded-full border-2 border-cyan-300 animate-spin" style={{animationDuration:"1s",animationDirection:"reverse"}} />
          <div className="absolute inset-0 flex items-center justify-center text-3xl">🔬</div>
        </div>
        <h2 className="text-2xl font-bold text-white mb-2" style={{fontFamily:"'Exo 2',sans-serif"}}>Analyzing Waste</h2>
        <p className="text-cyan-400/70 text-sm">Vision AI is classifying material composition...</p>
        <div className="mt-6 flex gap-2 justify-center">
          {["Scanning","Classifying","Computing"].map((s,i) => (
            <span key={s} className="text-xs text-cyan-500/50 animate-pulse" style={{animationDelay:`${i*0.3}s`}}>{s}...</span>
          ))}
        </div>
      </div>
    </div>
  )
}

<<<<<<< HEAD
export default function App() {
  const [page, setPage] = useState("camera")
  const [capturedImage, setCapturedImage] = useState(null)
  const [analysisData, setAnalysisData] = useState(null)

=======
// ── Session restore loading screen ────────────────────────────────────────────
function LoadingScreen() {
  return (
    <div style={{
      minHeight:"100vh", background:"#030712",
      display:"flex", alignItems:"center", justifyContent:"center",
      flexDirection:"column", gap:16,
    }}>
      <div style={{ fontSize:40 }}>♻️</div>
      <div style={{ color:"#475569", fontSize:13, fontFamily:"sans-serif" }}>Loading...</div>
    </div>
  )
}

// ── Bottom navigation bar ─────────────────────────────────────────────────────
function BottomNav({ page, setPage }) {
  const btnStyle = (active) => ({
    flex: 1,
    padding: "12px 0",
    background: "none",
    border: "none",
    cursor: "pointer",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "4px",
    color: active ? "#4ade80" : "#475569",
    fontSize: "11px",
    fontWeight: active ? "bold" : "normal",
    transition: "color 0.2s"
  })

  return (
    <div style={{
      position: "fixed",
      bottom: 0,
      left: "50%",
      transform: "translateX(-50%)",
      width: "100%",
      maxWidth: "600px",
      background: "#0a0f1e",
      borderTop: "1px solid #1e293b",
      display: "flex",
      zIndex: 100
    }}>
      <button style={btnStyle(page === "home")} onClick={() => setPage("home")}>
        <span style={{ fontSize: "20px" }}>🏠</span>
        Home
      </button>
      <button style={btnStyle(page === "camera" || page === "scan_result")} onClick={() => setPage("camera")}>
        <span style={{ fontSize: "20px" }}>📷</span>
        Camera
      </button>
      <button style={btnStyle(page === "scanner")} onClick={() => setPage("scanner")}>
        <span style={{ fontSize: "20px" }}>🤖</span>
        AI Scan
      </button>
      <button style={btnStyle(page === "settings")} onClick={() => setPage("settings")}>
        <span style={{ fontSize: "20px" }}>⚙️</span>
        Settings
      </button>
    </div>
  )
}

// ── Inner app — has access to AuthContext ─────────────────────────────────────
function AppInner() {
  const { user, isLoggedIn, needsLanguage, loading, logout } = useAuth()

  const [page,          setPage]          = useState("home")
  const [capturedImage, setCapturedImage] = useState(null)
  const [analysisData,  setAnalysisData]  = useState(null)

  // ── Camera / Analyze ────────────────────────────────────────────────────────
>>>>>>> 3879e0d (kinda proto?)
  const handleCapture = (imageBlob, imageUrl) => {
    setCapturedImage({ blob: imageBlob, url: imageUrl })
    setPage("analyzing")
    analyzeImage(imageBlob)
  }

  const analyzeImage = async (blob) => {
    try {
      const formData = new FormData()
      formData.append("image", blob, `capture_${Date.now()}.jpg`)
      const res = await fetch("http://localhost:8000/analyze", {
        method: "POST",
        body: formData
      })
      if (res.ok) {
        const data = await res.json()
        setAnalysisData(data)
      } else {
<<<<<<< HEAD
        // Backend returned error — use mock data
        setAnalysisData(MOCK_DATA)
      }
    } catch (err) {
      // Backend not running — use mock data so app still works
      console.log("Backend not available, using demo data")
      setAnalysisData(MOCK_DATA)
    } finally {
      // Always go to dashboard, never get stuck
      setPage("dashboard")
=======
        setAnalysisData(MOCK_DATA)
      }
    } catch (err) {
      console.log("Backend not available, using demo data")
      setAnalysisData(MOCK_DATA)
    } finally {
      setPage("scan_result")
>>>>>>> 3879e0d (kinda proto?)
    }
  }

  const handleRescan = () => {
    setCapturedImage(null)
    setAnalysisData(null)
    setPage("camera")
  }

<<<<<<< HEAD
  if (page === "camera")    return <CameraPage onCapture={handleCapture} />
  if (page === "analyzing") return <AnalyzingScreen />
  if (page === "dashboard") return <DashboardPage data={analysisData} image={capturedImage} onRescan={handleRescan} />
=======
  const handleLogout = () => {
    logout()              // clears token + user + preferences from AuthContext
    setPage("home")
    setCapturedImage(null)
    setAnalysisData(null)
  }

  // ── Guard 1: Restoring session from token ───────────────────────────────────
  if (loading) return <LoadingScreen />

  // ── Guard 2: Not logged in → Login screen ───────────────────────────────────
  // NOTE: LoginPage now uses AuthContext.login() — no need for onLogin prop
  if (!isLoggedIn) return <LoginPage />

  // ── Guard 3: First-time login → Language setup (only shown ONCE ever) ───────
  if (needsLanguage) return <LanguageSetupPage />

  // ── Guard 4: Settings page (full screen, but keeps bottom nav) ──────────────
  if (page === "settings") return (
    <>
      <SettingsPage onBack={() => setPage("home")} />
      <BottomNav page={page} setPage={setPage} />
    </>
  )

  // ── Guard 5: Analyzing spinner (no bottom nav) ──────────────────────────────
  if (page === "analyzing") return <AnalyzingScreen />

  // ── Render main pages ───────────────────────────────────────────────────────
  const isAdmin = user?.role === "admin"

  const renderPage = () => {
    if (page === "scan_result") return (
      <div style={{ paddingBottom:"70px" }}>
        <DashboardPage data={analysisData} image={capturedImage} onRescan={handleRescan} />
      </div>
    )

    if (page === "camera") return (
      <div style={{ paddingBottom:"70px" }}>
        <CameraPage onCapture={handleCapture} />
      </div>
    )

    if (page === "scanner") return (
      <div style={{ paddingBottom:"70px" }}>
        <ScannerPage />
      </div>
    )

    // Home → role-based dashboard
    if (isAdmin) return (
      <div style={{ paddingBottom:"70px" }}>
        <AdminDashboard
          user={user}
          onLogout={handleLogout}
          onGoToScanner={() => setPage("scanner")}
        />
      </div>
    )

    return (
      <div style={{ paddingBottom:"70px" }}>
        <UserDashboard
          user={user}
          onLogout={handleLogout}
          onGoToScanner={() => setPage("scanner")}
        />
      </div>
    )
  }

  return (
    <>
      {renderPage()}
      <BottomNav page={page} setPage={setPage} />
    </>
  )
}

// ── Root export — wraps everything in AuthProvider ────────────────────────────
export default function App() {
  return (
    <AuthProvider>
      <AppInner />
    </AuthProvider>
  )
>>>>>>> 3879e0d (kinda proto?)
}
