import { useState, useEffect } from "react"

const STATS = [
  { label:"Total Waste Collected", value:2847, unit:"kg",   delta:"+12%", color:"#4ade80" },
  { label:"Carbon CO₂ Saved",      value:1203, unit:"kg",   delta:"+8%",  color:"#2dd4bf" },
  { label:"Segregation Accuracy",  value:87,   unit:"%",    delta:"+3%",  color:"#fbbf24" },
  { label:"Active Participants",   value:342,  unit:"users", delta:"+24", color:"#a78bfa" },
]

const WEEKLY = [
  { day:"Mon", dry:45, wet:32, haz:8  },
  { day:"Tue", dry:62, wet:41, haz:5  },
  { day:"Wed", dry:38, wet:28, haz:12 },
  { day:"Thu", dry:71, wet:55, haz:3  },
  { day:"Fri", dry:83, wet:47, haz:9  },
  { day:"Sat", dry:55, wet:38, haz:6  },
  { day:"Sun", dry:29, wet:22, haz:4  },
]

const BINS = [
  { name:"Block A – Lobby",    scans:234, accuracy:91, status:"active"  },
  { name:"Block B – Canteen",  scans:187, accuracy:84, status:"active"  },
  { name:"Block C – Entrance", scans:156, accuracy:78, status:"warning" },
  { name:"Library – Ground",   scans:98,  accuracy:95, status:"active"  },
  { name:"Gym – Floor 2",      scans:67,  accuracy:88, status:"active"  },
]

function AnimNum({ target }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    let cur = 0; const step = target / 60
    const t = setInterval(() => { cur=Math.min(cur+step,target); setN(Math.round(cur)); if(cur>=target)clearInterval(t) },16)
    return ()=>clearInterval(t)
  },[target])
  return <>{n.toLocaleString()}</>
}

export default function AdminDashboard({ user, onLogout, onGoToScanner }) {
  const maxH = Math.max(...WEEKLY.map(d=>d.dry+d.wet+d.haz))

  return (
    <div style={{ minHeight:"100vh", background:"#030712", fontFamily:"'Exo 2',sans-serif", color:"#e2e8f0" }}>
      <style>{`
        @keyframes fadeUp { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
        @keyframes pulse2 { 0%,100%{opacity:1} 50%{opacity:0.4} }
        .adcard { background:rgba(15,23,42,0.8); border:1px solid rgba(255,255,255,0.06); border-radius:16px; padding:20px; transition:border-color 0.2s; }
        .adcard:hover { border-color:rgba(74,222,128,0.15); }
      `}</style>

      {/* Nav */}
      <nav style={{ height:60, borderBottom:"1px solid rgba(255,255,255,0.06)",
        background:"rgba(3,7,18,0.9)", backdropFilter:"blur(16px)",
        display:"flex", alignItems:"center", justifyContent:"space-between",
        padding:"0 24px", position:"sticky", top:0, zIndex:100 }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <div style={{ width:34, height:34, borderRadius:10,
            background:"linear-gradient(135deg,#22c55e,#16a34a)",
            display:"flex", alignItems:"center", justifyContent:"center", fontSize:18 }}>♻️</div>
          <span style={{ fontWeight:800, fontSize:17, letterSpacing:"-0.01em" }}>
            Eco<span style={{ color:"#4ade80" }}>Del</span>
          </span>
          <span style={{ fontSize:10, padding:"2px 8px", borderRadius:999, fontFamily:"'JetBrains Mono',monospace",
            background:"rgba(251,191,36,0.1)", color:"#fbbf24", border:"1px solid rgba(251,191,36,0.2)" }}>
            Admin
          </span>
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:12 }}>
          <button onClick={onGoToScanner}
            style={{ padding:"6px 16px", background:"rgba(74,222,128,0.1)", border:"1px solid rgba(74,222,128,0.2)",
              borderRadius:8, color:"#4ade80", fontSize:12, cursor:"pointer", fontFamily:"'Exo 2',sans-serif" }}>
            📷 Open Scanner
          </button>
          <div style={{ textAlign:"right" }}>
            <div style={{ fontSize:13, fontWeight:600 }}>{user.name}</div>
            <div style={{ fontSize:11, color:"#64748b" }}>{user.org}</div>
          </div>
          <div style={{ width:36, height:36, borderRadius:"50%",
            background:"linear-gradient(135deg,#f59e0b,#d97706)",
            display:"flex", alignItems:"center", justifyContent:"center",
            fontSize:12, fontWeight:800, color:"#fff" }}>{user.avatar}</div>
          <button onClick={onLogout}
            style={{ padding:"6px 14px", background:"transparent", border:"1px solid rgba(255,255,255,0.08)",
              borderRadius:8, color:"#64748b", fontSize:12, cursor:"pointer", fontFamily:"'Exo 2',sans-serif",
              transition:"all 0.2s" }}
            onMouseEnter={e=>{e.currentTarget.style.borderColor="#f87171";e.currentTarget.style.color="#f87171"}}
            onMouseLeave={e=>{e.currentTarget.style.borderColor="rgba(255,255,255,0.08)";e.currentTarget.style.color="#64748b"}}>
            Sign Out
          </button>
        </div>
      </nav>

      <div style={{ padding:"28px 24px", maxWidth:1400, margin:"0 auto" }}>

        {/* Welcome */}
        <div style={{ marginBottom:28, animation:"fadeUp 0.4s ease" }}>
          <h2 style={{ fontSize:22, fontWeight:800, letterSpacing:"-0.01em" }}>
            Good morning, {user.name.split(" ")[0]} 👋
          </h2>
          <p style={{ color:"#64748b", fontSize:13, marginTop:4 }}>
            {user.org} — {new Date().toLocaleDateString("en-IN",{weekday:"long",year:"numeric",month:"long",day:"numeric"})}
          </p>
        </div>

        {/* KPI Row */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:16, marginBottom:20 }}>
          {STATS.map((s,i) => (
            <div key={i} className="adcard" style={{ animation:`fadeUp 0.4s ${0.05+i*0.06}s ease both` }}>
              <div style={{ fontSize:10, color:"#64748b", letterSpacing:"0.1em", textTransform:"uppercase",
                fontFamily:"'JetBrains Mono',monospace", marginBottom:10 }}>{s.label}</div>
              <div style={{ display:"flex", alignItems:"flex-end", gap:6, marginBottom:10 }}>
                <span style={{ fontSize:38, fontWeight:800, color:s.color, lineHeight:1 }}>
                  <AnimNum target={s.value}/>
                </span>
                <span style={{ fontSize:14, color:"#475569", marginBottom:4, fontFamily:"'JetBrains Mono',monospace" }}>{s.unit}</span>
              </div>
              <span style={{ fontSize:11, fontFamily:"'JetBrains Mono',monospace", padding:"2px 8px", borderRadius:999,
                color: s.delta.startsWith("+") ? "#4ade80" : "#f87171",
                background: s.delta.startsWith("+") ? "rgba(74,222,128,0.1)" : "rgba(248,113,113,0.1)" }}>
                {s.delta}
              </span>
              <span style={{ fontSize:11, color:"#475569", marginLeft:6 }}>vs last month</span>
            </div>
          ))}
        </div>

        {/* Row 2 */}
        <div style={{ display:"grid", gridTemplateColumns:"1.4fr 1fr", gap:16, marginBottom:20 }}>

          {/* Bar chart */}
          <div className="adcard" style={{ animation:"fadeUp 0.4s 0.28s ease both" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
              <div>
                <div style={{ fontSize:10, color:"#64748b", letterSpacing:"0.1em", textTransform:"uppercase", fontFamily:"'JetBrains Mono',monospace" }}>Weekly Breakdown</div>
                <div style={{ fontSize:17, fontWeight:700, marginTop:4 }}>7-Day Waste Collection</div>
              </div>
              <div style={{ display:"flex", gap:14 }}>
                {[["Dry","#2dd4bf"],["Wet","#4ade80"],["Hazardous","#f87171"]].map(([l,c])=>(
                  <div key={l} style={{ display:"flex", alignItems:"center", gap:5, fontSize:11, color:"#64748b" }}>
                    <div style={{ width:8, height:8, borderRadius:2, background:c }}/>{l}
                  </div>
                ))}
              </div>
            </div>
            <div style={{ display:"flex", alignItems:"flex-end", gap:8, height:90 }}>
              {WEEKLY.map((d,i)=>(
                <div key={i} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:4 }}>
                  <div style={{ width:"100%", display:"flex", flexDirection:"column", justifyContent:"flex-end", height:72, gap:2 }}>
                    {[["haz","#f87171"],["wet","#4ade80"],["dry","#2dd4bf"]].map(([k,c])=>(
                      <div key={k} style={{ width:"100%", background:c, opacity:0.8, borderRadius:"3px 3px 0 0",
                        height:`${(d[k]/maxH)*72}px`, minHeight:2, transition:"height 0.8s ease" }}/>
                    ))}
                  </div>
                  <span style={{ fontSize:9, color:"#475569", fontFamily:"'JetBrains Mono',monospace" }}>{d.day}</span>
                </div>
              ))}
            </div>
            <div style={{ display:"flex", justifyContent:"space-between", marginTop:18,
              paddingTop:18, borderTop:"1px solid rgba(255,255,255,0.05)" }}>
              {[["Total Scans","1,247"],["Avg / Day","178"],["Peak Day","Friday"],["Best Accuracy","95%"]].map(([l,v])=>(
                <div key={l} style={{ textAlign:"center" }}>
                  <div style={{ fontSize:16, fontWeight:700 }}>{v}</div>
                  <div style={{ fontSize:9, color:"#475569", letterSpacing:"0.08em", textTransform:"uppercase", fontFamily:"'JetBrains Mono',monospace", marginTop:2 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Accuracy rings */}
          <div className="adcard" style={{ animation:"fadeUp 0.4s 0.34s ease both" }}>
            <div style={{ fontSize:10, color:"#64748b", letterSpacing:"0.1em", textTransform:"uppercase", fontFamily:"'JetBrains Mono',monospace", marginBottom:16 }}>Segregation Accuracy</div>
            <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:16 }}>
              {/* Big ring */}
              <div style={{ position:"relative", width:130, height:130 }}>
                <svg width={130} height={130} style={{ transform:"rotate(-90deg)" }}>
                  <circle cx={65} cy={65} r={52} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth={12}/>
                  <circle cx={65} cy={65} r={52} fill="none" stroke="#fbbf24" strokeWidth={12}
                    strokeLinecap="round" strokeDasharray={`${2*Math.PI*52}`}
                    strokeDashoffset={`${2*Math.PI*52*(1-0.87)}`} style={{ transition:"stroke-dashoffset 1s ease" }}/>
                </svg>
                <div style={{ position:"absolute", inset:0, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center" }}>
                  <span style={{ fontSize:24, fontWeight:800, color:"#fbbf24" }}>87%</span>
                  <span style={{ fontSize:9, color:"#64748b", fontFamily:"'JetBrains Mono',monospace" }}>overall</span>
                </div>
              </div>
              <div style={{ width:"100%", display:"flex", flexDirection:"column", gap:12 }}>
                {[["Dry Waste",91,"#2dd4bf"],["Wet / Organic",84,"#4ade80"],["Hazardous",78,"#f87171"]].map(([l,v,c])=>(
                  <div key={l}>
                    <div style={{ display:"flex", justifyContent:"space-between", marginBottom:5 }}>
                      <span style={{ fontSize:12, color:"#94a3b8" }}>{l}</span>
                      <span style={{ fontSize:12, fontWeight:700, color:c, fontFamily:"'JetBrains Mono',monospace" }}>{v}%</span>
                    </div>
                    <div style={{ height:5, background:"rgba(255,255,255,0.05)", borderRadius:99, overflow:"hidden" }}>
                      <div style={{ width:`${v}%`, height:"100%", background:c, borderRadius:99, opacity:0.8 }}/>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Row 3 */}
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1.6fr", gap:16 }}>

          {/* Participation */}
          <div className="adcard" style={{ animation:"fadeUp 0.4s 0.40s ease both" }}>
            <div style={{ fontSize:10, color:"#64748b", letterSpacing:"0.1em", textTransform:"uppercase", fontFamily:"'JetBrains Mono',monospace", marginBottom:16 }}>User Participation</div>
            <div style={{ display:"flex", alignItems:"center", gap:20, marginBottom:20 }}>
              <div style={{ position:"relative", width:90, height:90, flexShrink:0 }}>
                <svg width={90} height={90} style={{ transform:"rotate(-90deg)" }}>
                  <circle cx={45} cy={45} r={36} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth={9}/>
                  <circle cx={45} cy={45} r={36} fill="none" stroke="#a78bfa" strokeWidth={9}
                    strokeLinecap="round" strokeDasharray={`${2*Math.PI*36}`}
                    strokeDashoffset={`${2*Math.PI*36*(1-0.68)}`}/>
                </svg>
                <div style={{ position:"absolute", inset:0, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center" }}>
                  <span style={{ fontSize:18, fontWeight:800, color:"#a78bfa" }}>68%</span>
                </div>
              </div>
              <div>
                <div style={{ fontSize:30, fontWeight:800, color:"#a78bfa" }}>342</div>
                <div style={{ fontSize:12, color:"#64748b" }}>of 503 residents</div>
                <div style={{ fontSize:10, marginTop:8, padding:"3px 8px", borderRadius:999, display:"inline-block",
                  background:"rgba(74,222,128,0.1)", color:"#4ade80", border:"1px solid rgba(74,222,128,0.2)",
                  fontFamily:"'JetBrains Mono',monospace" }}>↑ 24 new this week</div>
              </div>
            </div>
            <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
              {[["Daily Active",228,"45%"],["Weekly Active",312,"62%"],["Monthly Active",342,"68%"]].map(([l,v,p])=>(
                <div key={l} style={{ display:"flex", justifyContent:"space-between", alignItems:"center",
                  padding:"8px 12px", background:"rgba(255,255,255,0.03)", borderRadius:8, border:"1px solid rgba(255,255,255,0.04)" }}>
                  <span style={{ fontSize:12, color:"#94a3b8" }}>{l}</span>
                  <div style={{ display:"flex", gap:8, alignItems:"center" }}>
                    <span style={{ fontSize:14, fontWeight:700 }}>{v}</span>
                    <span style={{ fontSize:10, color:"#475569", fontFamily:"'JetBrains Mono',monospace" }}>{p}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bin performance */}
          <div className="adcard" style={{ animation:"fadeUp 0.4s 0.46s ease both" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
              <div>
                <div style={{ fontSize:10, color:"#64748b", letterSpacing:"0.1em", textTransform:"uppercase", fontFamily:"'JetBrains Mono',monospace" }}>Bin Performance</div>
                <div style={{ fontSize:16, fontWeight:700, marginTop:2 }}>5 Active Bins</div>
              </div>
              <div style={{ fontSize:10, padding:"3px 10px", borderRadius:999, background:"rgba(74,222,128,0.1)",
                color:"#4ade80", border:"1px solid rgba(74,222,128,0.2)", fontFamily:"'JetBrains Mono',monospace" }}>
                ● Live
              </div>
            </div>
            <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
              {BINS.map((b,i)=>{
                const col = b.accuracy>=90?"#4ade80":b.accuracy>=80?"#fbbf24":"#f87171"
                return (
                  <div key={i} style={{ display:"flex", alignItems:"center", gap:12, padding:"10px 14px",
                    background:"rgba(255,255,255,0.03)", borderRadius:10, border:"1px solid rgba(255,255,255,0.05)",
                    animation:`fadeUp 0.3s ${0.46+i*0.06}s ease both` }}>
                    <div style={{ width:8, height:8, borderRadius:"50%", flexShrink:0,
                      background: b.status==="active"?"#4ade80":"#fbbf24",
                      boxShadow: b.status==="active"?"0 0 8px rgba(74,222,128,0.6)":"0 0 8px rgba(251,191,36,0.6)",
                      animation:"pulse2 2s ease infinite" }}/>
                    <div style={{ flex:1, minWidth:0 }}>
                      <div style={{ fontSize:12, fontWeight:600, whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{b.name}</div>
                      <div style={{ fontSize:10, color:"#64748b", marginTop:2 }}>{b.scans} scans this week</div>
                    </div>
                    <div style={{ textAlign:"right", flexShrink:0 }}>
                      <div style={{ fontSize:15, fontWeight:700, color:col }}>{b.accuracy}%</div>
                      <div style={{ fontSize:9, color:"#475569", fontFamily:"'JetBrains Mono',monospace" }}>accuracy</div>
                    </div>
                    <div style={{ width:52, height:4, background:"rgba(255,255,255,0.05)", borderRadius:99, overflow:"hidden", flexShrink:0 }}>
                      <div style={{ width:`${b.accuracy}%`, height:"100%", background:col, borderRadius:99 }}/>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
