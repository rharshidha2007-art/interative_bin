import { useState, useEffect } from "react"

const BADGES = [
  { icon:"🔍", label:"First Scan",      earned:true,  date:"Jan 3"  },
  { icon:"🌱", label:"Seedling",         earned:true,  date:"Jan 8"  },
  { icon:"🌳", label:"Tree Hugger",      earned:true,  date:"Jan 15" },
  { icon:"♻️", label:"Eco Warrior",      earned:true,  date:"Feb 2"  },
  { icon:"🏆", label:"Green Champion",   earned:true,  date:"Feb 14" },
  { icon:"⚡", label:"Carbon Crusher",   earned:false, date:null     },
  { icon:"🌍", label:"Planet Protector", earned:false, date:null     },
  { icon:"💎", label:"Eco Legend",       earned:false, date:null     },
]

const LEADERBOARD = [
  { rank:1,  name:"Sneha Pillai",   score:3241, avatar:"SP", delta:"+2" },
  { rank:2,  name:"Mohan Das",      score:2987, avatar:"MD", delta:"0"  },
  { rank:3,  name:"Asha Nair",      score:2654, avatar:"AN", delta:"+1" },
  { rank:4,  name:"Vikram Rajan",   score:2201, avatar:"VR", delta:"-1" },
  { rank:5,  name:"Divya Singh",    score:2098, avatar:"DS", delta:"+3" },
  { rank:6,  name:"Karthik B.",     score:1923, avatar:"KB", delta:"0"  },
  { rank:7,  name:"Arjun Mehta",    score:1847, avatar:"AM", delta:"+1", isMe:true },
  { rank:8,  name:"Preethi V.",     score:1734, avatar:"PV", delta:"-2" },
  { rank:9,  name:"Suresh Kumar",   score:1612, avatar:"SK", delta:"0"  },
  { rank:10, name:"Nandita Roy",    score:1589, avatar:"NR", delta:"+4" },
]

const HISTORY = [
  { week:"W1",value:8.2  },{ week:"W2",value:11.5 },
  { week:"W3",value:9.8  },{ week:"W4",value:14.2 },
  { week:"W5",value:12.1 },{ week:"W6",value:16.4 },
  { week:"W7",value:13.9 },{ week:"W8",value:18.2 },
]

function AnimNum({ target }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    let cur=0; const step=target/60
    const t=setInterval(()=>{ cur=Math.min(cur+step,target); setN(Math.round(cur)); if(cur>=target)clearInterval(t) },16)
    return ()=>clearInterval(t)
  },[target])
  return <>{n.toLocaleString()}</>
}

function SparkLine({ data, color="#2dd4bf" }) {
  const w=280, h=56
  const vals=data.map(d=>d.value)
  const mn=Math.min(...vals), mx=Math.max(...vals)
  const pts=vals.map((v,i)=>{
    const x=(i/(vals.length-1))*w
    const y=h-((v-mn)/(mx-mn))*(h-8)-4
    return [x,y]
  })
  const line=pts.map(([x,y],i)=>`${i===0?"M":"L"} ${x} ${y}`).join(" ")
  const area=`M 0 ${h} L ${pts.map(([x,y])=>`${x} ${y}`).join(" L ")} L ${w} ${h} Z`
  return (
    <svg width="100%" height={h} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
      <path d={area} fill={color} opacity={0.12}/>
      <path d={line} fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"/>
      {pts.map(([x,y],i)=><circle key={i} cx={x} cy={y} r={3} fill={color}/>)}
    </svg>
  )
}

export default function UserDashboard({ user, onLogout, onGoToScanner }) {
  const streak=12, ecoScore=1847, carbon=84.3, rank=7

  return (
    <div style={{ minHeight:"100vh", background:"#030712", fontFamily:"'Exo 2',sans-serif", color:"#e2e8f0" }}>
      <style>{`
        @keyframes fadeUp { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
        @keyframes glowGreen { 0%,100%{box-shadow:0 0 0 rgba(74,222,128,0)} 50%{box-shadow:0 0 20px rgba(74,222,128,0.2)} }
        .udcard { background:rgba(15,23,42,0.8); border:1px solid rgba(255,255,255,0.06); border-radius:16px; padding:20px; transition:border-color 0.2s; }
        .udcard:hover { border-color:rgba(74,222,128,0.12); }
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
            background:"rgba(74,222,128,0.1)", color:"#4ade80", border:"1px solid rgba(74,222,128,0.2)" }}>
            My Dashboard
          </span>
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:12 }}>
          <button onClick={onGoToScanner}
            style={{ padding:"6px 16px", background:"rgba(74,222,128,0.1)", border:"1px solid rgba(74,222,128,0.2)",
              borderRadius:8, color:"#4ade80", fontSize:12, cursor:"pointer", fontFamily:"'Exo 2',sans-serif" }}>
            📷 Scan Waste
          </button>
          <div style={{ textAlign:"right" }}>
            <div style={{ fontSize:13, fontWeight:600 }}>{user.name}</div>
            <div style={{ fontSize:11, color:"#64748b" }}>{user.org}</div>
          </div>
          <div style={{ width:36, height:36, borderRadius:"50%",
            background:"linear-gradient(135deg,#4ade80,#22c55e)",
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
            Welcome back, {user.name.split(" ")[0]}! 🌿
          </h2>
          <p style={{ color:"#64748b", fontSize:13, marginTop:4 }}>
            {user.org} — Keep up your streak, you're doing amazing!
          </p>
        </div>

        {/* Top 4 cards */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:16, marginBottom:20 }}>

          {/* Eco Score */}
          <div className="udcard" style={{ textAlign:"center", animation:"fadeUp 0.4s 0.05s ease both", animationFillMode:"both" }}>
            <div style={{ fontSize:10, color:"#64748b", letterSpacing:"0.1em", textTransform:"uppercase", fontFamily:"'JetBrains Mono',monospace", marginBottom:10 }}>Eco Score</div>
            <div style={{ fontSize:44, fontWeight:800, color:"#4ade80", lineHeight:1 }}>
              <AnimNum target={ecoScore}/>
            </div>
            <div style={{ fontSize:11, color:"#64748b", marginTop:6 }}>Green Champion</div>
            <div style={{ height:3, background:"rgba(255,255,255,0.05)", borderRadius:99, margin:"12px 0 4px" }}>
              <div style={{ width:"73%", height:"100%", background:"linear-gradient(90deg,#4ade80,#2dd4bf)", borderRadius:99 }}/>
            </div>
            <div style={{ fontSize:10, color:"#64748b" }}>73% to Eco Warrior</div>
          </div>

          {/* Streak */}
          <div className="udcard" style={{ textAlign:"center", animation:"fadeUp 0.4s 0.10s ease both" }}>
            <div style={{ fontSize:10, color:"#64748b", letterSpacing:"0.1em", textTransform:"uppercase", fontFamily:"'JetBrains Mono',monospace", marginBottom:10 }}>Daily Streak</div>
            <div style={{ fontSize:44, fontWeight:800, color:"#fbbf24", lineHeight:1 }}>🔥 {streak}</div>
            <div style={{ fontSize:11, color:"#64748b", marginTop:6 }}>consecutive days</div>
            <div style={{ display:"flex", justifyContent:"center", gap:4, marginTop:14, flexWrap:"wrap" }}>
              {[...Array(14)].map((_,i)=>(
                <div key={i} style={{ width:13, height:13, borderRadius:3,
                  background: i<streak ? "#fbbf24" : "rgba(255,255,255,0.06)",
                  opacity: i<streak ? Math.max(0.4, 1-(streak-1-i)*0.06) : 0.4 }}/>
              ))}
            </div>
          </div>

          {/* Carbon */}
          <div className="udcard" style={{ textAlign:"center", animation:"fadeUp 0.4s 0.15s ease both" }}>
            <div style={{ fontSize:10, color:"#64748b", letterSpacing:"0.1em", textTransform:"uppercase", fontFamily:"'JetBrains Mono',monospace", marginBottom:10 }}>Carbon Saved</div>
            <div style={{ fontSize:40, fontWeight:800, color:"#2dd4bf", lineHeight:1 }}>
              <AnimNum target={Math.round(carbon)}/>
            </div>
            <div style={{ fontSize:14, color:"#475569", marginTop:4, fontFamily:"'JetBrains Mono',monospace" }}>kg CO₂</div>
            <div style={{ fontSize:11, color:"#64748b", marginTop:8 }}>
              = 🌳 {Math.round(carbon/12)} trees planted equiv.
            </div>
          </div>

          {/* Rank */}
          <div className="udcard" style={{ textAlign:"center", animation:"fadeUp 0.4s 0.20s ease both" }}>
            <div style={{ fontSize:10, color:"#64748b", letterSpacing:"0.1em", textTransform:"uppercase", fontFamily:"'JetBrains Mono',monospace", marginBottom:10 }}>Org Rank</div>
            <div style={{ fontSize:44, fontWeight:800, color:"#a78bfa", lineHeight:1 }}>#{rank}</div>
            <div style={{ fontSize:11, color:"#64748b", marginTop:6 }}>out of 342 users</div>
            <div style={{ fontSize:10, marginTop:10, padding:"3px 8px", borderRadius:999, display:"inline-block",
              background:"rgba(74,222,128,0.1)", color:"#4ade80", border:"1px solid rgba(74,222,128,0.2)",
              fontFamily:"'JetBrains Mono',monospace" }}>↑ +1 since last week</div>
          </div>
        </div>

        {/* Row 2 */}
        <div style={{ display:"grid", gridTemplateColumns:"1.5fr 1fr", gap:16, marginBottom:20 }}>

          {/* Carbon History */}
          <div className="udcard" style={{ animation:"fadeUp 0.4s 0.26s ease both" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
              <div>
                <div style={{ fontSize:10, color:"#64748b", letterSpacing:"0.1em", textTransform:"uppercase", fontFamily:"'JetBrains Mono',monospace" }}>Carbon Savings History</div>
                <div style={{ fontSize:17, fontWeight:700, marginTop:4 }}>8-Week Trend</div>
              </div>
              <div style={{ textAlign:"right" }}>
                <div style={{ fontSize:22, fontWeight:700, color:"#2dd4bf" }}>+84.3 kg</div>
                <div style={{ fontSize:11, color:"#64748b" }}>total CO₂ saved</div>
              </div>
            </div>
            <SparkLine data={HISTORY} color="#2dd4bf"/>
            <div style={{ display:"flex", justifyContent:"space-between", marginTop:8 }}>
              {HISTORY.map((d,i)=>(
                <div key={i} style={{ textAlign:"center" }}>
                  <div style={{ fontSize:9, color:"#475569", fontFamily:"'JetBrains Mono',monospace" }}>{d.week}</div>
                  <div style={{ fontSize:10, color:"#2dd4bf", fontWeight:600 }}>{d.value}</div>
                </div>
              ))}
            </div>
            <div style={{ display:"flex", gap:10, marginTop:16, paddingTop:16, borderTop:"1px solid rgba(255,255,255,0.05)" }}>
              {[["Best Week","18.2 kg"],["Avg / Week","10.5 kg"],["This Week","18.2 kg"]].map(([l,v])=>(
                <div key={l} style={{ flex:1, padding:"10px", background:"rgba(255,255,255,0.03)", borderRadius:8, textAlign:"center" }}>
                  <div style={{ fontSize:14, fontWeight:700, color:"#2dd4bf" }}>{v}</div>
                  <div style={{ fontSize:9, color:"#475569", letterSpacing:"0.08em", textTransform:"uppercase", fontFamily:"'JetBrains Mono',monospace", marginTop:2 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Badges */}
          <div className="udcard" style={{ animation:"fadeUp 0.4s 0.32s ease both" }}>
            <div style={{ fontSize:10, color:"#64748b", letterSpacing:"0.1em", textTransform:"uppercase", fontFamily:"'JetBrains Mono',monospace", marginBottom:16 }}>Achievements & Badges</div>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:10, marginBottom:16 }}>
              {BADGES.map((b,i)=>(
                <div key={i} style={{ textAlign:"center", opacity: b.earned?1:0.3,
                  transition:"transform 0.2s", cursor:"default" }}
                  onMouseEnter={e=>b.earned&&(e.currentTarget.style.transform="scale(1.1)")}
                  onMouseLeave={e=>e.currentTarget.style.transform="scale(1)"}>
                  <div style={{ width:42, height:42, borderRadius:12, margin:"0 auto 6px",
                    background: b.earned?"rgba(74,222,128,0.08)":"rgba(255,255,255,0.02)",
                    border: `1px solid ${b.earned?"rgba(74,222,128,0.25)":"rgba(255,255,255,0.05)"}`,
                    display:"flex", alignItems:"center", justifyContent:"center", fontSize:20,
                    boxShadow: b.earned?"0 0 12px rgba(74,222,128,0.12)":"none" }}>
                    {b.icon}
                  </div>
                  <div style={{ fontSize:9, color: b.earned?"#e2e8f0":"#475569",
                    fontWeight: b.earned?600:400, lineHeight:1.2 }}>{b.label}</div>
                  {b.earned&&<div style={{ fontSize:8, color:"#475569", marginTop:2, fontFamily:"'JetBrains Mono',monospace" }}>{b.date}</div>}
                </div>
              ))}
            </div>
            <div style={{ padding:"10px 14px", background:"rgba(167,139,250,0.06)",
              border:"1px solid rgba(167,139,250,0.18)", borderRadius:10, display:"flex", alignItems:"center", gap:10 }}>
              <span style={{ fontSize:20 }}>⚡</span>
              <div>
                <div style={{ fontSize:12, fontWeight:600, color:"#a78bfa" }}>Next: Carbon Crusher</div>
                <div style={{ fontSize:11, color:"#64748b" }}>Save 100 kg CO₂ — 15.7 kg to go</div>
              </div>
            </div>
          </div>
        </div>

        {/* Leaderboard */}
        <div className="udcard" style={{ animation:"fadeUp 0.4s 0.38s ease both" }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:18 }}>
            <div>
              <div style={{ fontSize:10, color:"#64748b", letterSpacing:"0.1em", textTransform:"uppercase", fontFamily:"'JetBrains Mono',monospace" }}>Organisation Leaderboard</div>
              <div style={{ fontSize:17, fontWeight:700, marginTop:4 }}>Top 10 — {user.org}</div>
            </div>
            <div style={{ display:"flex", gap:6 }}>
              {["Weekly","Monthly","All Time"].map((t,i)=>(
                <button key={t} style={{ padding:"5px 12px", borderRadius:8, fontSize:11, cursor:"pointer",
                  fontFamily:"'Exo 2',sans-serif", border:"1px solid",
                  background: i===2?"rgba(74,222,128,0.08)":"transparent",
                  color: i===2?"#4ade80":"#64748b",
                  borderColor: i===2?"rgba(74,222,128,0.25)":"rgba(255,255,255,0.07)" }}>
                  {t}
                </button>
              ))}
            </div>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:8 }}>
            {LEADERBOARD.map((p,i)=>(
              <div key={p.rank} style={{ display:"flex", alignItems:"center", gap:10, padding:"10px 14px",
                background: p.isMe?"rgba(74,222,128,0.05)":"rgba(255,255,255,0.02)",
                border: `1px solid ${p.isMe?"rgba(74,222,128,0.2)":"rgba(255,255,255,0.05)"}`,
                borderRadius:10, animation:`fadeUp 0.3s ${0.38+i*0.04}s ease both` }}>
                <div style={{ width:28, height:28, borderRadius:8, display:"flex", alignItems:"center", justifyContent:"center",
                  fontWeight:800, fontSize:13, flexShrink:0,
                  background: p.rank===1?"linear-gradient(135deg,#fbbf24,#d97706)"
                             : p.rank===2?"linear-gradient(135deg,#94a3b8,#64748b)"
                             : p.rank===3?"linear-gradient(135deg,#fb923c,#ea580c)"
                             : "rgba(255,255,255,0.06)",
                  color: p.rank<=3?"#fff":"#64748b" }}>
                  {p.rank<=3?["🥇","🥈","🥉"][p.rank-1]:p.rank}
                </div>
                <div style={{ width:30, height:30, borderRadius:"50%", flexShrink:0,
                  background: p.isMe?"linear-gradient(135deg,#4ade80,#22c55e)":"rgba(255,255,255,0.08)",
                  display:"flex", alignItems:"center", justifyContent:"center",
                  fontSize:10, fontWeight:700, color: p.isMe?"#fff":"#94a3b8" }}>
                  {p.avatar}
                </div>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ fontSize:13, fontWeight: p.isMe?700:500,
                    color: p.isMe?"#4ade80":"#e2e8f0", whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>
                    {p.name} {p.isMe&&<span style={{ fontSize:10, color:"#64748b", fontFamily:"'JetBrains Mono',monospace" }}>(You)</span>}
                  </div>
                </div>
                <div style={{ textAlign:"right", flexShrink:0 }}>
                  <div style={{ fontSize:14, fontWeight:700, fontFamily:"'JetBrains Mono',monospace" }}>{p.score.toLocaleString()}</div>
                  <div style={{ fontSize:10, fontFamily:"'JetBrains Mono',monospace",
                    color: p.delta.startsWith("+")?"#4ade80":p.delta==="0"?"#475569":"#f87171" }}>
                    {p.delta==="0"?"–":p.delta} rank
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
