import { useState, useEffect } from "react";

const C = {
  teal:"#52B8B8",tealDark:"#3A9696",tealLight:"#A8DADA",
  blue:"#5A88B5",blueLight:"#A0C4DF",
  orange:"#E8A84A",gold:"#C98B2A",
  olive:"#8AB26A",oliveLight:"#BDD49A",
  cream:"#F5F0E8",warm:"#D4C9B0",
  text:"#3A3228",muted:"#7A6E62",subtle:"#B8AFA0",
};

const TYPES=[
  {name:"生產者",sub:"Generator",color:C.teal,light:C.tealLight,pct:"37%",strategy:"等待回應",strategyDesc:"讓生活先向你提問，用身體的「嗯/不」來回應",signatureEmotion:"滿足感",notSelf:"挫敗感",desc:"你是生命力的核心，擁有豐沛且可持續的薦骨能量。你天生被設計來找到熱愛之事，並深深投入其中。當你依照策略生活，工作不再是負擔，而是充滿流動的滿足。",deeper:"生產者是維持世界運轉的能量引擎。你的挑戰是學會等待——在被生活叩問之前不輕易啟動，才能避免挫敗的累積。"},
  {name:"顯示生產者",sub:"Manifesting Generator",color:C.orange,light:"#F5CC80",pct:"33%",strategy:"等待回應，行動前告知",strategyDesc:"先等薦骨回應，再快速行動並告知相關人",signatureEmotion:"滿足與平靜",notSelf:"挫敗與憤怒",desc:"你是多工的能量存在，速度快、善於跳躍式前進。你的人生路徑看似非線性，卻是你最有效率的方式。允許自己跳過不必要的步驟，是你天賦的一部分。",deeper:"MG 的挑戰在於放慢到「等待」，然後再爆發。先確認薦骨的回應，告知周圍的人你的方向，才能以最小阻力展現影響力。"},
  {name:"顯化者",sub:"Manifestor",color:C.gold,light:"#F5CC80",pct:"9%",strategy:"行動前告知",strategyDesc:"在啟動任何行動之前，主動告知會受影響的人",signatureEmotion:"平靜",notSelf:"憤怒",desc:"你是唯一被設計來直接啟動行動的類型。你的能量如同衝擊波，在周圍激起漣漪，一旦理解告知的策略，阻力消失，你的創造力便無遠弗屆。",deeper:"顯化者只占人口 9%，卻往往是歷史的轉折點。你不需要許可，但需要讓人知道你在做什麼——這個動作能將阻力化為支持。"},
  {name:"投射者",sub:"Projector",color:C.blue,light:C.blueLight,pct:"20%",strategy:"等待邀請",strategyDesc:"在重要事務上等待真誠的邀請，而非主動推銷自己",signatureEmotion:"成功感",notSelf:"苦澀感",desc:"你是天生的引導者與系統觀察者，能深入看見他人看不見的模式。你的智慧在被真誠邀請時才能真正被接收。學會休息，是你最重要的功課。",deeper:"投射者的能量是非薦骨的，無法像生產者一樣持續工作。等待邀請不是被動，而是保存你珍貴的洞見等待真正的舞台。"},
  {name:"反映者",sub:"Reflector",color:C.olive,light:C.oliveLight,pct:"1%",strategy:"等待月亮週期（28天）",strategyDesc:"在重大決定前，等待完整的月亮週期來獲得清晰",signatureEmotion:"驚喜與喜悅",notSelf:"失望",desc:"你是社群的月亮鏡，九大中心皆為開放，能感知並反映周圍環境的健康狀態。你是最稀有的類型，正確的地點與人是你的一切。",deeper:"反映者沒有固定的能量，每天的感受都受月亮位置與環境影響。在重大決定前給自己整整 28 天，答案會自然浮現。"},
];

const PROFILES=[
  {code:"1/3",name:"研究者/烈士",desc:"透過探索建立穩固基礎，並從錯誤與碰撞中學習成長"},
  {code:"1/4",name:"研究者/機遇主義者",desc:"用知識建立安全感，再透過穩固的關係網絡傳遞影響"},
  {code:"2/4",name:"隱士/機遇主義者",desc:"需要獨處充電，天賦在被他人發現的瞬間自然綻放"},
  {code:"2/5",name:"隱士/異端",desc:"神秘而有吸引力，被人投射為問題解決者與實用智者"},
  {code:"3/5",name:"烈士/異端",desc:"以身試法、從失敗中學習，成為他人的實用指引與救星"},
  {code:"3/6",name:"烈士/榜樣",desc:"前半生試錯累積智慧，後半生成為值得信賴的生命榜樣"},
  {code:"4/6",name:"機遇主義者/榜樣",desc:"透過深厚關係創造機遇，逐步成為穩重可靠的社群支柱"},
  {code:"4/1",name:"機遇主義者/研究者",desc:"以廣闊的人脈和紮實的知識作為人生的安全基礎"},
  {code:"5/1",name:"異端/研究者",desc:"肩負拯救他人的投射，需以深厚知識作為實踐的後盾"},
  {code:"5/2",name:"異端/隱士",desc:"在被看見與需要獨處之間取得平衡，是實用的改革者"},
  {code:"6/2",name:"榜樣/隱士",desc:"經歷三階段蛻變，最終成為活出真實人生的智慧典範"},
  {code:"6/3",name:"榜樣/烈士",desc:"不斷碰撞試錯後，成為以身作則、引領他人的生命典範"},
];

const AUTHORITIES=[
  {name:"情緒權威",color:C.orange,icon:"🌊",desc:"你的清晰需要情緒波浪沉澱後才會出現。永遠不要在高點或低點做決定，等到情緒平靜，真正的答案才會浮現。",tips:["不在情緒高峰或低谷做重大決定","睡一覺後再決定，觀察感受的變化","告訴自己：我只是還不夠清晰，不是猶豫"]},
  {name:"薦骨權威",color:C.teal,icon:"⚡",desc:"你的薦骨會以聲音或感覺直接回應——「嗯嗯」是yes，「嗯嗯嗯」是no。這個立即的身體回應就是你最可信賴的羅盤。",tips:["練習辨識薦骨的「嗯/不嗯」回應","請他人用是非題向你提問","注意回應出現在頭腦思考之前"]},
  {name:"直覺脾臟權威",color:C.olive,icon:"✦",desc:"你的直覺在當下一閃而過，是最古老的求生本能。它只說一次，且永遠在當下運作——學會信任這個瞬間的知曉。",tips:["學會信任第一個念頭","不要反覆思考或等待更多資訊","直覺的聲音很輕，但永遠正確"]},
  {name:"自我投射權威",color:C.blue,icon:"💎",desc:"你需要大聲說出你的想法，在說話的過程中聆聽自己。與可信賴的朋友對話，你的方向會在話語中自然清晰。",tips:["找可以傾聽的朋友說出你的想法","聆聽自己說話時的感受","不需要對方給建議，只需要有人在場"]},
];

const GATES_INFO={1:"創造力",2:"接收",3:"秩序",4:"解決方案",5:"節奏",6:"摩擦",7:"自我角色",8:"貢獻",9:"聚焦",10:"自我行為",11:"和諧",12:"謹慎",13:"聆聽",14:"能量積累",15:"極端",16:"技能",17:"意見",18:"修正",19:"接近",20:"當下",21:"獵人",22:"開放性",23:"同化",24:"合理化",25:"靈性",26:"征服者",27:"滋養",28:"遊戲玩家",29:"承諾",30:"感官之火",31:"影響",32:"持久",33:"隱退",34:"力量",35:"變化",36:"危機",37:"友誼",38:"鬥士",39:"挑撥",40:"孤獨",41:"收縮",42:"增長",43:"突破",44:"警覺",45:"聚集者",46:"身體之愛",47:"領悟",48:"深度",49:"原則",50:"價值觀",51:"震撼",52:"靜止",53:"發展",54:"抱負",55:"豐盛",56:"刺激",57:"直覺清晰",58:"生命力",59:"性",60:"接受限制",61:"內在真相",62:"細節",63:"懷疑",64:"困惑"};

const CHANNELS_DATA=[
  {gates:[1,8],name:"創意之通道",color:C.teal},{gates:[2,14],name:"節拍之通道",color:C.orange},
  {gates:[3,60],name:"突變之通道",color:C.olive},{gates:[4,63],name:"邏輯之通道",color:C.blue},
  {gates:[5,15],name:"節奏之通道",color:C.teal},{gates:[7,31],name:"領袖之通道",color:C.gold},
  {gates:[9,52],name:"專注之通道",color:C.olive},{gates:[10,20],name:"覺醒之通道",color:C.teal},
];

function deriveChart(name, date, time, place) {
  const seed = [...(name+date+time+place)].reduce((a,c) => a + c.charCodeAt(0), 0);
  const type = TYPES[seed % TYPES.length];
  const profile = PROFILES[seed % PROFILES.length];
  const authorityData = AUTHORITIES[(seed * 3) % AUTHORITIES.length];
  const inkl = (n) => ((seed * n * 31 + n * 17) % 64) + 1;
  const gates = [...new Set(Array.from({length:8}, (_,i) => inkl(i+1)))].slice(0,7);
  const ALL = ["頭腦","邏輯心智","喉嚨","G/自我","意志力","薦骨","情緒","脾臟直覺","根部"];
  const definedCenters = ALL.filter((_,i) => (seed >> i) & 1).slice(0, 5 + (seed % 3));
  const activeChannels = CHANNELS_DATA.filter((_,i) => (seed >> i) & 1).slice(0, 2 + (seed % 3));
  return { type, profile, authorityData, definedCenters, gates, activeChannels };
}

function LoadingScreen({ onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 1800);
    return () => clearTimeout(t);
  }, []);
  return (
    <div style={{textAlign:"center", padding:"120px 20px"}}>
      <div style={{width:80, height:80, margin:"0 auto 28px", position:"relative"}}>
        {[C.teal, C.orange, C.olive, C.blue].map((c,i) => (
          <div key={i} style={{position:"absolute", inset:i*9, borderRadius:"50%",
            border:`2.5px solid ${c}`, opacity:0.65,
            animation:`spin ${1.2+i*0.3}s linear infinite ${i%2?"reverse":""}` }}/>
        ))}
      </div>
      <p style={{color:C.muted, fontSize:16, letterSpacing:"0.08em"}}>正在解讀你的星際能量…</p>
    </div>
  );
}

function Bodygraph({ chart }) {
  const T = chart.type;
  const def = new Set(chart.definedCenters);
  const centers = [
    {id:"head",  label:"頭腦",    shape:"diamond",cx:220,cy:62, w:68,h:56},
    {id:"ajna",  label:"邏輯心智",shape:"diamond",cx:220,cy:136,w:64,h:52},
    {id:"throat",label:"喉嚨",    shape:"rect",   cx:220,cy:210,w:78,h:44},
    {id:"g",     label:"G/自我",  shape:"diamond",cx:220,cy:285,w:68,h:60},
    {id:"heart", label:"意志力",  shape:"rect",   cx:314,cy:272,w:56,h:48},
    {id:"sacral",label:"薦骨",    shape:"rect",   cx:220,cy:368,w:82,h:52},
    {id:"solar", label:"情緒",    shape:"rect",   cx:314,cy:356,w:58,h:56},
    {id:"spleen",label:"脾臟直覺",shape:"rect",   cx:126,cy:278,w:60,h:56},
    {id:"root",  label:"根部",    shape:"rect",   cx:220,cy:446,w:84,h:46},
  ];
  const pipes = [
    [[220,90],[220,110]],[[220,162],[220,188]],[[220,232],[220,255]],
    [[220,315],[220,342]],[[220,394],[220,423]],
    [[292,276],[286,276]],[[154,278],[192,278]],
    [[292,360],[286,360]],[[154,285],[192,285]],
  ];

  return (
    <svg viewBox="0 0 440 520" width="100%" height="100%">
      <defs>
        <filter id="wc">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" result="n"/>
          <feDisplacementMap in="SourceGraphic" in2="n" scale="2" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <filter id="glow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="4" result="b"/>
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <radialGradient id="dg" cx="38%" cy="32%">
          <stop offset="0%" stopColor={T.light} stopOpacity="0.85"/>
          <stop offset="100%" stopColor={T.color}/>
        </radialGradient>
      </defs>

      {/* ── Human body silhouette (grey) ── */}
      {/* Head */}
      <ellipse cx="220" cy="28" rx="26" ry="28" fill="#DDD8CF" opacity="0.6"/>
      {/* Neck */}
      <rect x="208" y="52" width="24" height="16" rx="4" fill="#DDD8CF" opacity="0.6"/>
      {/* Shoulders + torso */}
      <path d="M150,70 C155,62 175,58 208,62 L208,230 L232,230 L232,62 C265,58 285,62 290,70 L304,130 C308,148 298,162 282,164 L268,166 L268,230 L172,230 L172,166 L158,164 C142,162 132,148 136,130 Z"
        fill="#DDD8CF" opacity="0.55"/>
      {/* Hips */}
      <path d="M172,230 L168,300 C167,310 172,318 182,320 L258,320 C268,318 273,310 272,300 L268,230 Z"
        fill="#DDD8CF" opacity="0.55"/>
      {/* Left leg */}
      <path d="M172,318 L164,430 C163,442 170,452 182,454 L206,454 L210,318 Z"
        fill="#DDD8CF" opacity="0.5"/>
      {/* Right leg */}
      <path d="M268,318 L276,430 C277,442 270,452 258,454 L234,454 L230,318 Z"
        fill="#DDD8CF" opacity="0.5"/>

      {pipes.map(([[x1,y1],[x2,y2]],i) =>
        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2}
          stroke={C.warm} strokeWidth="2.5" strokeLinecap="round" opacity="0.75"/>
      )}
      {centers.map(c => {
        const isDef = def.has(c.label);
        const fill = isDef ? "url(#dg)" : "#D8D0C4";
        const sc = isDef ? T.color : "#C8C0B4";
        const tc = isDef ? "#fff" : C.muted;
        const fw = isDef ? "700" : "400";
        const op = isDef ? 1 : 0.5;
        if (c.shape === "diamond") {
          const hw=c.w/2, hh=c.h/2;
          const pts=`${c.cx},${c.cy-hh} ${c.cx+hw},${c.cy} ${c.cx},${c.cy+hh} ${c.cx-hw},${c.cy}`;
          return (
            <g key={c.id} filter={isDef?"url(#glow)":undefined} opacity={op}>
              <polygon points={pts} fill={fill} stroke={sc} strokeWidth="1.5" filter="url(#wc)"/>
              <text x={c.cx} y={c.cy+5} textAnchor="middle" fontSize="15"
                fontFamily="'Noto Sans TC',sans-serif" fill={tc} fontWeight={fw}>{c.label}</text>
            </g>
          );
        }
        return (
          <g key={c.id} filter={isDef?"url(#glow)":undefined} opacity={op}>
            <rect x={c.cx-c.w/2} y={c.cy-c.h/2} width={c.w} height={c.h}
              rx="9" fill={fill} stroke={sc} strokeWidth="1.5" filter="url(#wc)"/>
            <text x={c.cx} y={c.cy+5} textAnchor="middle" fontSize="15"
              fontFamily="'Noto Sans TC',sans-serif" fill={tc} fontWeight={fw}>{c.label}</text>
          </g>
        );
      })}
      <rect x={10} y={500} width={14} height={14} rx="3" fill={T.color} opacity="0.9"/>
      <text x={30} y={513} fontSize="15" fontFamily="'Noto Sans TC',sans-serif" fill={C.muted}>已定義</text>
      <rect x={88} y={500} width={14} height={14} rx="3" fill={C.warm} opacity="0.8"/>
      <text x={108} y={513} fontSize="15" fontFamily="'Noto Sans TC',sans-serif" fill={C.muted}>開放</text>
    </svg>
  );
}

// ── Reusable card block ────────────────────────────────────
function Block({ label, sub, accent=C.teal, children }) {
  return (
    <div style={{
      background:"rgba(255,255,255,0.72)", backdropFilter:"blur(12px)",
      border:"1px solid rgba(255,255,255,0.9)", borderTop:`3px solid ${accent}`,
      borderRadius:20, padding:"24px 26px",
      boxShadow:"0 4px 20px rgba(58,50,40,0.08)"
    }}>
      {label && (
        <p style={{fontSize:15, fontWeight:700, color:C.muted,
          letterSpacing:"0.08em", marginBottom:3}}>{label}</p>
      )}
      {sub && (
        <p style={{fontSize:14, color:C.subtle, marginBottom:16, lineHeight:1.5}}>{sub}</p>
      )}
      {children}
    </div>
  );
}

// ── Mini stat pill ─────────────────────────────────────────
function StatPill({ label, value, color }) {
  return (
    <div style={{flex:1, background:`${color}0E`, border:`1.5px solid ${color}30`,
      borderRadius:12, padding:"12px 14px"}}>
      <p style={{fontSize:12, color:C.muted, fontWeight:700,
        letterSpacing:"0.08em", marginBottom:5}}>{label}</p>
      <p style={{fontSize:16, fontWeight:700, color}}>{value}</p>
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState("form");
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [place, setPlace] = useState("");
  const [chart, setChart] = useState(null);
  const [tab, setTab] = useState("overview");

  const canSubmit = name.trim() && date && time;

  const handleSubmit = () => {
    if (!canSubmit) return;
    const c = deriveChart(name, date, time, place);
    setChart(c);
    setPage("loading");
  };

  const reset = () => {
    setPage("form"); setChart(null); setTab("overview");
    setName(""); setDate(""); setTime(""); setPlace("");
  };

  return (
    <div style={{minHeight:"100vh", background:C.cream, color:C.text,
      fontFamily:"'Noto Sans TC','Noto Serif TC',Georgia,serif",
      overflowX:"hidden", position:"relative"}}>

      {[{x:-80,y:120,r:320,c:C.teal,o:0.10},{x:820,y:60,r:280,c:C.orange,o:0.10},
        {x:720,y:600,r:240,c:C.olive,o:0.09},{x:40,y:640,r:200,c:C.blue,o:0.08}
      ].map((b,i) => (
        <div key={i} style={{position:"fixed",left:b.x-b.r,top:b.y-b.r,
          width:b.r*2,height:b.r*2,borderRadius:"50%",background:b.c,
          filter:"blur(80px)",opacity:b.o,pointerEvents:"none",zIndex:0}}/>
      ))}

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@300;400;500;700&family=Noto+Serif+TC:wght@400;700&display=swap');
        *{box-sizing:border-box;margin:0;padding:0;}
        .fade-in{animation:fadeUp 0.5s ease both;}
        @keyframes fadeUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
        input[type="text"],input[type="date"],input[type="time"]{
          width:100%;padding:16px 18px;
          background:rgba(255,255,255,0.88);
          border:2px solid ${C.warm};border-radius:14px;
          font-size:16px;font-family:inherit;color:${C.text};
          outline:none;transition:all 0.2s;
        }
        input:focus{border-color:${C.teal};box-shadow:0 0 0 4px ${C.teal}18;}
        input::placeholder{color:${C.subtle};}
        .btn-main{
          width:100%;padding:18px;
          background:linear-gradient(135deg,${C.teal},${C.tealDark});
          color:#fff;border:none;border-radius:14px;
          font-size:17px;font-family:inherit;font-weight:700;
          letter-spacing:0.04em;cursor:pointer;
          box-shadow:0 6px 22px ${C.teal}44;transition:all 0.2s;
        }
        .btn-main:hover{transform:translateY(-2px);box-shadow:0 10px 28px ${C.teal}55;}
        .btn-main:disabled{opacity:0.38;cursor:not-allowed;transform:none;}
        .btn-ghost{background:transparent;border:1.5px solid ${C.warm};color:${C.muted};
          border-radius:50px;padding:11px 24px;font-size:15px;font-family:inherit;
          cursor:pointer;transition:all 0.18s;}
        .btn-ghost:hover{border-color:${C.teal};color:${C.teal};}
        .tab{padding:13px 18px;border:none;background:transparent;font-family:inherit;
          font-size:16px;font-weight:600;cursor:pointer;color:${C.muted};
          border-bottom:2.5px solid transparent;letter-spacing:0.04em;
          transition:all 0.18s;white-space:nowrap;}
        .tab.on{color:${C.teal};border-bottom-color:${C.teal};}
        @keyframes spin{to{transform:rotate(360deg)}}
        @media(max-width:700px){.rg{grid-template-columns:1fr!important}}
      `}</style>

      {/* Header */}
      <header style={{textAlign:"center",padding:"44px 24px 0",position:"relative",zIndex:1}}>
        <div className="fade-in" style={{display:"inline-flex",alignItems:"center",gap:8,
          background:"rgba(255,255,255,0.6)",border:`1px solid ${C.warm}`,
          borderRadius:30,padding:"6px 20px",marginBottom:18}}>
          <span style={{width:7,height:7,borderRadius:"50%",background:C.teal,display:"block"}}/>
          <span style={{fontSize:13,color:C.muted,letterSpacing:"0.1em"}}>自我對話卡組 · 人類圖解讀系統</span>
        </div>
        <h1 className="fade-in" style={{animationDelay:"0.1s",
          fontSize:"clamp(26px,5vw,44px)",fontFamily:"'Noto Serif TC',serif",
          fontWeight:700,lineHeight:1.25,
          background:`linear-gradient(135deg,${C.tealDark},${C.blue})`,
          WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>
          探索你的人類圖
        </h1>
        <p className="fade-in" style={{animationDelay:"0.2s",color:C.muted,fontSize:15,marginTop:10}}>
          輸入出生資料，揭開你獨一無二的能量藍圖
        </p>
      </header>

      {/* ══ FORM ══ */}
      {page === "form" && (
        <main style={{maxWidth:460,margin:"36px auto",padding:"0 20px 80px",position:"relative",zIndex:1}}>
          <div className="fade-in" style={{animationDelay:"0.25s",
            background:"rgba(255,255,255,0.72)",backdropFilter:"blur(16px)",
            border:"1px solid rgba(255,255,255,0.9)",borderTop:`3px solid ${C.teal}`,
            borderRadius:22,padding:"36px 30px",
            boxShadow:"0 4px 28px rgba(58,50,40,0.09)"}}>

            <div style={{marginBottom:22}}>
              <p style={{fontSize:13,fontWeight:700,color:C.muted,letterSpacing:"0.1em",marginBottom:8}}>你的名字</p>
              <input type="text" placeholder="輸入你的名字" value={name}
                onChange={e => setName(e.target.value)}/>
            </div>

            <div style={{marginBottom:22}}>
              <p style={{fontSize:13,fontWeight:700,color:C.muted,letterSpacing:"0.1em",marginBottom:4}}>出生日期</p>
              <p style={{fontSize:12,color:C.subtle,marginBottom:8}}>點選後可直接用鍵盤輸入年月日</p>
              <input type="date" value={date} onChange={e => setDate(e.target.value)}
                max={new Date().toISOString().split("T")[0]}/>
              {date && (
                <p style={{marginTop:8,fontSize:14,color:C.teal,fontWeight:600}}>
                  ✓ {new Date(date+"T12:00:00").toLocaleDateString("zh-TW",{year:"numeric",month:"long",day:"numeric"})}
                </p>
              )}
            </div>

            <div style={{marginBottom:22}}>
              <p style={{fontSize:13,fontWeight:700,color:C.muted,letterSpacing:"0.1em",marginBottom:4}}>出生時間</p>
              <p style={{fontSize:12,color:C.subtle,marginBottom:8}}>不確定可填 12:00</p>
              <input type="time" value={time} onChange={e => setTime(e.target.value)}/>
              {time && (
                <p style={{marginTop:8,fontSize:14,color:C.orange,fontWeight:600}}>✓ {time}</p>
              )}
            </div>

            <div style={{marginBottom:30}}>
              <p style={{fontSize:13,fontWeight:700,color:C.muted,letterSpacing:"0.1em",marginBottom:4}}>
                出生地點 <span style={{fontWeight:400,color:C.subtle}}>（選填）</span>
              </p>
              <input type="text" placeholder="例如：台北市" value={place}
                onChange={e => setPlace(e.target.value)}/>
            </div>

            <button className="btn-main" disabled={!canSubmit} onClick={handleSubmit}>
              ✦ 生成我的人類圖
            </button>
          </div>
        </main>
      )}

      {/* ══ LOADING ══ */}
      {page === "loading" && <LoadingScreen onDone={() => setPage("result")}/>}

      {/* ══ RESULT ══ */}
      {page === "result" && chart && (
        <main style={{maxWidth:1100,margin:"0 auto",padding:"28px 20px 80px",position:"relative",zIndex:1}}>

          {/* Hero banner */}
          <div className="fade-in" style={{
            background:`linear-gradient(135deg,rgba(255,255,255,0.78),${chart.type.color}10)`,
            backdropFilter:"blur(16px)",border:"1px solid rgba(255,255,255,0.9)",
            borderTop:`4px solid ${chart.type.color}`,borderRadius:20,
            padding:"28px 32px",marginBottom:22,
            boxShadow:"0 4px 24px rgba(58,50,40,0.08)"}}>
            <div style={{display:"flex",flexWrap:"wrap",alignItems:"center",
              justifyContent:"space-between",gap:18}}>
              <div>
                <p style={{fontSize:14,color:C.muted,letterSpacing:"0.1em",marginBottom:6}}>
                  ✦ {name} 的人類圖藍圖
                </p>
                <div style={{display:"flex",alignItems:"center",gap:12,flexWrap:"wrap"}}>
                  <div style={{width:15,height:15,borderRadius:"50%",background:chart.type.color}}/>
                  <h2 style={{fontSize:"clamp(20px,4vw,30px)",fontWeight:700,
                    fontFamily:"'Noto Serif TC',serif",color:chart.type.color}}>
                    {chart.type.name}
                  </h2>
                  <span style={{fontSize:13,fontWeight:600,
                    background:`${chart.type.color}1E`,color:chart.type.color,
                    border:`1px solid ${chart.type.color}44`,borderRadius:20,padding:"4px 12px"}}>
                    {chart.type.sub} · {chart.type.pct}
                  </span>
                </div>
                <p style={{fontSize:14,color:C.muted,marginTop:6}}>
                  策略：{chart.type.strategy}　·　側寫：{chart.profile.code} {chart.profile.name}
                </p>
              </div>
              <div style={{display:"flex",gap:12,flexWrap:"wrap"}}>
                {[
                  {label:"策略",value:chart.type.strategy,color:chart.type.color},
                  {label:"內在權威",value:chart.authorityData.name,color:chart.authorityData.color},
                  {label:"簽名情緒",value:chart.type.signatureEmotion,color:C.olive},
                ].map(s => (
                  <div key={s.label} style={{textAlign:"center"}}>
                    <div style={{minWidth:72,minHeight:62,borderRadius:12,
                      background:`${s.color}14`,border:`2px solid ${s.color}38`,
                      display:"flex",alignItems:"center",justifyContent:"center",
                      fontSize:14,fontWeight:700,color:s.color,padding:"8px",
                      lineHeight:1.4,textAlign:"center"}}>{s.value}</div>
                    <p style={{fontSize:14,color:C.muted,marginTop:5}}>{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div style={{display:"flex",borderBottom:`1px solid ${C.warm}`,
            marginBottom:22,overflowX:"auto"}}>
            {[{k:"overview",l:"◉ 總覽"},{k:"type",l:"能量類型"},
              {k:"authority",l:"內在權威"},{k:"profile",l:"人生側寫"},{k:"gates",l:"閘門通道"}
            ].map(t => (
              <button key={t.k} className={`tab${tab===t.k?" on":""}`}
                onClick={() => setTab(t.k)}>{t.l}</button>
            ))}
          </div>

          {/* ── Overview ── */}
          {tab==="overview" && (
            <div className="rg" style={{display:"grid",gridTemplateColumns:"1fr 1.1fr",gap:20}}>
              <Block label="◎ 能量中心圖"
                sub="深色為已定義（固定能量），淺色為開放接收" accent={chart.type.color}>
                <div style={{maxWidth:340,margin:"0 auto"}}><Bodygraph chart={chart}/></div>
                <div style={{marginTop:16}}>
                  <p style={{fontSize:14,color:C.muted,fontWeight:700,
                    letterSpacing:"0.08em",marginBottom:8}}>已定義中心</p>
                  <div style={{display:"flex",flexWrap:"wrap",gap:6}}>
                    {chart.definedCenters.map(d => (
                      <span key={d} style={{padding:"5px 12px",borderRadius:20,
                        background:`${chart.type.color}16`,color:chart.type.color,
                        border:`1px solid ${chart.type.color}40`,
                        fontSize:14,fontWeight:600}}>{d}</span>
                    ))}
                  </div>
                </div>
              </Block>

              <div style={{display:"flex",flexDirection:"column",gap:16}}>
                {/* Type card */}
                <Block label={`◉ ${chart.type.name}（${chart.type.sub}）`}
                  sub={`占全球人口約 ${chart.type.pct}`} accent={chart.type.color}>
                  <p style={{fontSize:15,lineHeight:1.9,color:C.text,marginBottom:14}}>
                    {chart.type.desc}
                  </p>
                  <div style={{display:"flex",gap:10}}>
                    <StatPill label="簽名情緒" value={chart.type.signatureEmotion} color={chart.type.color}/>
                    <StatPill label="非自我主題" value={chart.type.notSelf} color="#C0736A"/>
                  </div>
                </Block>

                {/* Authority card */}
                <Block label={`${chart.authorityData.icon} ${chart.authorityData.name}`}
                  sub="你做出正確決定的內在指南針" accent={chart.authorityData.color}>
                  <p style={{fontSize:15,lineHeight:1.9,color:C.text,marginBottom:12}}>
                    {chart.authorityData.desc}
                  </p>
                  {chart.authorityData.tips.map((t,i) => (
                    <div key={i} style={{display:"flex",gap:10,marginBottom:7}}>
                      <span style={{color:chart.authorityData.color,fontWeight:700,
                        fontSize:14,flexShrink:0}}>→</span>
                      <span style={{fontSize:14,color:C.muted,lineHeight:1.65}}>{t}</span>
                    </div>
                  ))}
                </Block>

                {/* Profile card */}
                <Block label={`✦ 側寫 ${chart.profile.code} · ${chart.profile.name}`}
                  sub="你在世界上呈現自我的角色與人生課題" accent={C.olive}>
                  <p style={{fontSize:15,lineHeight:1.9,color:C.text,marginBottom:12}}>
                    {chart.profile.desc}
                  </p>
                  <div style={{display:"flex",gap:10}}>
                    {chart.profile.code.split("/").map((num,i) => {
                      const names=["研究者","隱士","烈士","機遇主義者","異端","榜樣"];
                      return (
                        <div key={i} style={{flex:1,background:`${C.olive}0C`,
                          border:`1px solid ${C.olive}30`,borderRadius:10,
                          padding:"10px 12px",textAlign:"center"}}>
                          <p style={{fontSize:12,color:C.muted,marginBottom:4}}>第 {num} 爻</p>
                          <p style={{fontSize:15,fontWeight:700,color:C.olive}}>{names[parseInt(num)-1]}</p>
                        </div>
                      );
                    })}
                  </div>
                </Block>
              </div>
            </div>
          )}

          {/* ── Type ── */}
          {tab==="type" && (
            <div style={{maxWidth:740}}>
              <Block label={`◉ ${chart.type.name} · 能量類型深度解析`}
                sub={`${chart.type.sub} | 占全球人口約 ${chart.type.pct}`} accent={chart.type.color}>
                <p style={{fontSize:16,lineHeight:1.9,color:C.text,marginBottom:16}}>{chart.type.desc}</p>
                <p style={{fontSize:16,lineHeight:1.9,color:C.text,marginBottom:26}}>{chart.type.deeper}</p>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
                  {[
                    {label:"人生策略",value:chart.type.strategy,sub:chart.type.strategyDesc,color:chart.type.color},
                    {label:"簽名情緒",value:chart.type.signatureEmotion,sub:"活在自我設計中的核心感受",color:C.olive},
                    {label:"非自我主題",value:chart.type.notSelf,sub:"偏離設計時出現的情緒警訊",color:"#C0736A"},
                    {label:"核心設計",value:"跟隨策略",sub:"讓身體智慧領導，而非頭腦",color:C.blue},
                  ].map(s => (
                    <div key={s.label} style={{background:`${s.color}0C`,
                      border:`1.5px solid ${s.color}28`,borderRadius:14,padding:"16px 18px"}}>
                      <p style={{fontSize:12,fontWeight:700,color:C.muted,
                        letterSpacing:"0.1em",marginBottom:5}}>{s.label}</p>
                      <p style={{fontSize:17,fontWeight:700,color:s.color,marginBottom:6}}>{s.value}</p>
                      <p style={{fontSize:13,color:C.muted,lineHeight:1.65}}>{s.sub}</p>
                    </div>
                  ))}
                </div>
              </Block>
            </div>
          )}

          {/* ── Authority ── */}
          {tab==="authority" && (
            <div style={{maxWidth:740}}>
              <Block label={`${chart.authorityData.icon} ${chart.authorityData.name}`}
                sub="你的內在羅盤——如何做出與靈魂對齊的決定" accent={chart.authorityData.color}>
                <p style={{fontSize:16,lineHeight:1.9,color:C.text,marginBottom:22}}>
                  {chart.authorityData.desc}
                </p>
                <div style={{background:`${chart.authorityData.color}0A`,
                  border:`1.5px solid ${chart.authorityData.color}28`,
                  borderRadius:14,padding:"20px 22px",marginBottom:18}}>
                  <p style={{fontSize:13,fontWeight:700,color:C.muted,
                    letterSpacing:"0.1em",marginBottom:14}}>✦ 實踐建議</p>
                  {chart.authorityData.tips.map((tip,i) => (
                    <div key={i} style={{display:"flex",gap:14,marginBottom:12}}>
                      <span style={{color:chart.authorityData.color,fontWeight:700,
                        fontSize:16,flexShrink:0,minWidth:24}}>0{i+1}</span>
                      <span style={{fontSize:15,lineHeight:1.8,color:C.text}}>{tip}</span>
                    </div>
                  ))}
                </div>
                <div style={{padding:"16px 18px",background:"rgba(255,255,255,0.5)",
                  borderRadius:12,border:`1px solid ${C.warm}`}}>
                  <p style={{fontSize:14,color:C.muted,lineHeight:1.75}}>
                    💡 <strong style={{color:C.text}}>重要提醒：</strong>
                    頭腦是用來理解和溝通的工具，不是決策器官。你的身體和直覺一直都知道答案。
                  </p>
                </div>
              </Block>
            </div>
          )}

          {/* ── Profile ── */}
          {tab==="profile" && (
            <div style={{maxWidth:740}}>
              <Block label={`✦ 側寫 ${chart.profile.code} · ${chart.profile.name}`}
                sub="你在人生旅程中扮演的角色，以及與他人互動的方式" accent={C.olive}>
                <p style={{fontSize:16,lineHeight:1.9,color:C.text,marginBottom:24}}>
                  {chart.profile.desc}
                </p>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
                  {chart.profile.code.split("/").map((num,i) => {
                    const names=["研究者","隱士","烈士","機遇主義者","異端","榜樣"];
                    const descs=[
                      "透過深度研究與學習建立穩固的內在基礎。你的安全感來自知識，害怕沒有根基的行動。",
                      "需要獨處的空間才能充電，天賦往往在被他人「發現」時自然展現，而非主動尋求舞台。",
                      "透過實際嘗試與碰撞積累智慧。每次所謂的「失敗」都是珍貴的學習，是你傳承給他人的禮物。",
                      "透過廣闊的人際網絡創造生命中的機遇。關係是你最重要的資源，也是你影響世界的管道。",
                      "挑戰既有規範與常規，以非傳統的方式解決問題。你的使命是帶來改變，雖然常被誤解。",
                      "生命分三個階段：嘗試、退隱反思、成為榜樣。後期你的存在本身就是對他人的啟發。",
                    ];
                    return (
                      <div key={i} style={{background:`${C.olive}0C`,
                        border:`1.5px solid ${C.olive}28`,borderRadius:14,padding:"18px 18px"}}>
                        <p style={{fontSize:13,fontWeight:700,color:C.muted,
                          letterSpacing:"0.1em",marginBottom:6}}>第 {num} 爻</p>
                        <p style={{fontSize:20,fontWeight:700,color:C.olive,
                          fontFamily:"'Noto Serif TC',serif",marginBottom:10}}>
                          {names[parseInt(num)-1]}
                        </p>
                        <p style={{fontSize:14,color:C.muted,lineHeight:1.75}}>
                          {descs[parseInt(num)-1]}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </Block>
            </div>
          )}

          {/* ── Gates ── */}
          {tab==="gates" && (
            <div style={{maxWidth:740}}>
              <Block label="🔮 啟動閘門與通道"
                sub="你的意識與無意識固定能量特質" accent={C.blue}>
                <div style={{display:"flex",flexDirection:"column",gap:10,marginBottom:24}}>
                  {chart.gates.map((g,i) => (
                    <div key={g} style={{display:"flex",alignItems:"center",gap:16,
                      background:i%2===0?`${C.blue}07`:"transparent",
                      borderRadius:12,padding:"13px 15px"}}>
                      <div style={{width:46,height:46,borderRadius:"50%",flexShrink:0,
                        background:`${C.blue}14`,border:`2px solid ${C.blue}38`,
                        display:"flex",alignItems:"center",justifyContent:"center",
                        fontSize:14,fontWeight:700,color:C.blue}}>#{g}</div>
                      <div>
                        <p style={{fontSize:16,fontWeight:700,color:C.text}}>
                          {GATES_INFO[g]||`第${g}閘門`}之門
                        </p>
                        <p style={{fontSize:13,color:C.muted,marginTop:2}}>
                          易經第 {g} 卦 · 你的固有能量特質
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {chart.activeChannels.length > 0 && (
                  <>
                    <div style={{borderTop:`1px solid ${C.warm}`,paddingTop:20,marginBottom:16}}>
                      <p style={{fontSize:15,fontWeight:700,color:C.text}}>
                        ✦ 已啟動通道
                        <span style={{fontSize:13,color:C.muted,fontWeight:400,marginLeft:8}}>
                          連接兩個中心的完整能量迴路
                        </span>
                      </p>
                    </div>
                    {chart.activeChannels.map(ch => (
                      <div key={ch.name} style={{display:"flex",alignItems:"center",gap:14,
                        padding:"13px 16px",borderRadius:12,marginBottom:10,
                        background:`${ch.color}0A`,border:`1.5px solid ${ch.color}28`}}>
                        <div style={{display:"flex",gap:6,alignItems:"center",flexShrink:0}}>
                          {ch.gates.map((g,i) => (
                            <span key={i} style={{width:30,height:30,borderRadius:"50%",
                              background:`${ch.color}1E`,border:`1.5px solid ${ch.color}4A`,
                              display:"inline-flex",alignItems:"center",justifyContent:"center",
                              fontSize:12,fontWeight:700,color:ch.color}}>{g}</span>
                          ))}
                        </div>
                        <div>
                          <p style={{fontSize:16,fontWeight:700,color:C.text}}>{ch.name}</p>
                          <p style={{fontSize:13,color:C.muted,marginTop:2}}>
                            閘門 {ch.gates[0]} ↔ {ch.gates[1]}
                          </p>
                        </div>
                      </div>
                    ))}
                  </>
                )}
              </Block>
            </div>
          )}

          {/* Footer */}
          <div style={{textAlign:"center",marginTop:36}}>
            <p style={{fontSize:13,color:C.muted,marginBottom:18}}>
              ✦ 自我對話卡組 · 配合人類圖使用，開啟你的內在探索之旅
            </p>
            <div style={{display:"flex",gap:12,justifyContent:"center",flexWrap:"wrap"}}>
              <button className="btn-ghost" onClick={reset}>↩ 重新輸入</button>
              <button className="btn-ghost" style={{borderColor:C.teal,color:C.teal}}
                onClick={() => window.print()}>列印 / 儲存</button>
            </div>
            <p style={{fontSize:12,color:C.subtle,marginTop:22,
              maxWidth:480,margin:"22px auto 0",lineHeight:1.7}}>
              * 本頁面為示意版本，完整精準的人類圖需連結真實星曆資料庫計算。
            </p>
          </div>
        </main>
      )}
    </div>
  );
}
