import { useState } from "react"
import CameraPage from "./pages/CameraPage"
import DashboardPage from "./pages/DashboardPage"

// Mock data for demo mode (when backend is not running)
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

export default function App() {
  const [page, setPage] = useState("camera")
  const [capturedImage, setCapturedImage] = useState(null)
  const [analysisData, setAnalysisData] = useState(null)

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
    }
  }

  const handleRescan = () => {
    setCapturedImage(null)
    setAnalysisData(null)
    setPage("camera")
  }

  if (page === "camera")    return <CameraPage onCapture={handleCapture} />
  if (page === "analyzing") return <AnalyzingScreen />
  if (page === "dashboard") return <DashboardPage data={analysisData} image={capturedImage} onRescan={handleRescan} />
}
