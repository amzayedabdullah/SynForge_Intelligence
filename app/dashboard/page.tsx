 "use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Activity, AlertTriangle, ArrowDownRight, ArrowUpRight, Bell, Bot, Boxes,
  Check, ChevronDown, ChevronRight, CircleHelp, Clock3, Command, Cpu,
  Download, Factory, Gauge, LayoutDashboard, Menu, MoreHorizontal,
  PackageCheck, Search, Settings2, ShieldCheck, Sparkles, Thermometer,
  TrendingUp, Wrench, X, Zap
} from "lucide-react";
import {
  Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis,
  Bar, BarChart
} from "recharts";

const productionData = [
  { time: "06:00", output: 420, target: 460 }, { time: "07:00", output: 510, target: 500 },
  { time: "08:00", output: 560, target: 540 }, { time: "09:00", output: 490, target: 560 },
  { time: "10:00", output: 620, target: 580 }, { time: "11:00", output: 680, target: 620 },
  { time: "12:00", output: 640, target: 640 }, { time: "13:00", output: 720, target: 660 },
  { time: "14:00", output: 690, target: 680 }, { time: "15:00", output: 760, target: 700 },
  { time: "16:00", output: 810, target: 720 }, { time: "17:00", output: 780, target: 740 }
];

const machineData = [
  { id: "CNC-04", name: "CNC Milling Unit 04", area: "Machining · Line A", status: "Warning", health: 72, temp: "78°C", vibration: "4.8 mm/s", runtime: "186h", issue: "Bearing vibration trending upward" },
  { id: "PRS-02", name: "Hydraulic Press 02", area: "Forming · Line B", status: "Healthy", health: 96, temp: "54°C", vibration: "1.2 mm/s", runtime: "214h", issue: "Operating within normal parameters" },
  { id: "CON-11", name: "Conveyor Belt 11", area: "Assembly · Line C", status: "Healthy", health: 91, temp: "42°C", vibration: "0.8 mm/s", runtime: "163h", issue: "Operating within normal parameters" },
  { id: "MTR-07", name: "Industrial Motor 07", area: "Utilities · Plant 1", status: "Critical", health: 38, temp: "91°C", vibration: "7.1 mm/s", runtime: "302h", issue: "Thermal anomaly detected" }
];

const initialActions = [
  { id: 1, priority: "Critical", title: "Inspect motor MTR-07 cooling system", detail: "Thermal anomaly · Utilities · Plant 1", owner: "Maintenance team", due: "Due now" },
  { id: 2, priority: "High", title: "Schedule bearing inspection for CNC-04", detail: "Vibration trend · Machining · Line A", owner: "Mechanical team", due: "Within 4 hours" },
  { id: 3, priority: "Medium", title: "Review quality variance on Line B", detail: "Defect rate +1.8% · Forming", owner: "Quality lead", due: "Today, 16:00" }
];

function Metric({ label, value, unit, change, positive, icon: Icon, note }: any) {
  return <div className="metric-card">
    <div className="metric-top"><span>{label}</span><span className="metric-icon"><Icon size={17}/></span></div>
    <div className="metric-value">{value}<small>{unit}</small></div>
    <div className="metric-foot"><span className={positive ? "trend up" : "trend down"}>{positive ? <ArrowUpRight size={14}/> : <ArrowDownRight size={14}/>} {change}</span><span className="muted">{note}</span></div>
  </div>;
}

export default function Home() {
  const [active, setActive] = useState("Overview");
  const [range, setRange] = useState("Today");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState("CNC-04");
  const [actions, setActions] = useState(initialActions);
  const [showAll, setShowAll] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [toast, setToast] = useState("");
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [assistantText, setAssistantText] = useState("");
  const [assistantReply, setAssistantReply] = useState("I’m monitoring 24 connected assets. The most urgent signal is elevated temperature on MTR-07. I recommend a cooling-system inspection before the next production cycle.");
  const [activityTab, setActivityTab] = useState("All activity");

  const filteredMachines = useMemo(() => machineData.filter(m => `${m.name} ${m.id} ${m.area}`.toLowerCase().includes(search.toLowerCase())), [search]);
  const currentMachine = machineData.find(m => m.id === selected) || machineData[0];

  function notify(message: string) {
    setToast(message);
    window.setTimeout(() => setToast(""), 2600);
  }
  function completeAction(id: number) {
    setActions(prev => prev.filter(a => a.id !== id));
    notify("Action marked as completed");
  }
  function askAssistant() {
    if (!assistantText.trim()) return;
    setAssistantReply(`I’ve reviewed your request: “${assistantText}”. Based on the current demonstration dataset, prioritise MTR-07 for immediate inspection, then review CNC-04 vibration during the next planned maintenance window. Confirm all actions with your operations team.`);
    setAssistantText("");
  }

  const nav = [
    { name: "Overview", icon: LayoutDashboard }, { name: "Production", icon: TrendingUp },
    { name: "Asset intelligence", icon: Cpu }, { name: "Quality control", icon: ShieldCheck },
    { name: "Maintenance", icon: Wrench }, { name: "Inventory", icon: Boxes }
  ];

  return <main className="app-shell">
    <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
      <div className="brand">
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: 11, textDecoration: "none", color: "inherit", flex: 1 }}>
          <div className="brand-mark"><span/><span/><span/><span/></div>
          <div><div className="brand-name">synforge<span>.</span></div><div className="brand-sub">INTELLIGENCE PLATFORM</div></div>
        </Link>
        <button className="mobile-close" onClick={() => setMobileOpen(false)}><X size={18}/></button>
      </div>
      <div className="workspace-label">WORKSPACE</div>
      <button className="workspace-switch"><div className="workspace-avatar"><Factory size={17}/></div><span><b>Northstar Manufacturing</b><small>Enterprise workspace</small></span><ChevronDown size={15}/></button>
      <div className="nav-label">COMMAND CENTRE</div>
      <nav className="nav-list">{nav.map(item => <button key={item.name} className={`nav-item ${active === item.name ? "active" : ""}`} onClick={() => {setActive(item.name); setMobileOpen(false);}}><item.icon size={17}/><span>{item.name}</span>{item.name === "Maintenance" && <i className="nav-count">3</i>}</button>)}</nav>
      <div className="nav-label tools-label">INTELLIGENCE</div>
      <button className="nav-item" onClick={() => setAssistantOpen(true)}><Bot size={17}/><span>Operations advisor</span><span className="live-dot"/></button>
      <button className="nav-item" onClick={() => notify("Reports centre is part of this prototype.")}><Activity size={17}/><span>Reports & analytics</span></button>
      <div className="sidebar-bottom">
        <div className="plant-card"><div className="plant-card-head"><span className="live-dot"/> PLANT STATUS</div><div className="plant-status">All systems monitored</div><div className="plant-meter"><span/></div><div className="plant-foot"><span>24 assets connected</span><b>96.4%</b></div></div>
        <button className="nav-item" onClick={() => notify("Settings are not connected in this demo.")}><Settings2 size={17}/><span>Settings</span></button>
        <div className="profile"><div className="profile-avatar">ZA</div><div className="profile-copy"><b>Operations Admin</b><small>Plant administrator</small></div><MoreHorizontal size={18}/></div>
      </div>
    </aside>

    <section className="main-area">
      <header className="topbar">
        <div className="topbar-left"><button className="mobile-menu" onClick={() => setMobileOpen(true)}><Menu size={20}/></button><div className="breadcrumb">Workspace <ChevronRight size={14}/> <b>{active}</b></div></div>
        <div className="topbar-right">
          <div className="system-status"><span className="live-dot"/> Systems operational</div>
          <div className="top-divider"/>
          <label className="search-box"><Search size={16}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search assets..."/><kbd>⌘ K</kbd></label>
          <button className="icon-button" onClick={() => {setNotifications(!notifications); notify(notifications ? "Notifications muted" : "Notifications enabled");}} aria-label="Toggle notifications"><Bell size={18}/>{notifications && <i/>}</button>
          <div className="top-avatar">ZA</div>
        </div>
      </header>

      <div className="content">
        <div className="page-heading">
          <div><div className="eyebrow"><span className="eyebrow-line"/> FACTORY BRAIN <span className="eyebrow-date">/ LIVE OPERATIONS</span></div><h1>{active === "Overview" ? "Good morning, Admin" : active}</h1><p className="page-subtitle">Here’s what’s happening across your manufacturing floor today.</p></div>
          <div className="heading-actions"><div className="date-select"><Clock3 size={15}/><select value={range} onChange={e => setRange(e.target.value)}><option>Today</option><option>Last 7 days</option><option>Last 30 days</option></select><ChevronDown size={14}/></div><button className="button-secondary" onClick={() => notify("Report export prepared for this demo.")}><Download size={15}/> Export report</button><button className="button-primary" onClick={() => setAssistantOpen(true)}><Sparkles size={16}/> Operations Advisor</button></div>
        </div>

        <div className="insight-banner"><div className="insight-symbol"><Sparkles size={18}/></div><div className="insight-copy"><b>System advisory</b><span>Production is tracking <strong>6.8% above target</strong>. One asset requires attention: MTR-07 shows an abnormal thermal pattern.</span></div><button onClick={() => {setSelected("MTR-07"); document.getElementById("asset-panel")?.scrollIntoView({behavior:"smooth",block:"center"});}}>Review advisory <ChevronRight size={15}/></button><button className="banner-close" onClick={e => (e.currentTarget.parentElement as HTMLElement).style.display="none"}><X size={16}/></button></div>

        <div className="section-heading"><div><h2>Operational overview</h2><span>Key performance indicators <i>·</i> {range}</span></div><div className="updated"><span className="live-dot"/> Updated just now</div></div>
        <div className="metrics-grid">
          <Metric label="Overall equipment effectiveness" value="84.6" unit="%" change="2.4%" positive note="vs. previous period" icon={Gauge}/>
          <Metric label="Production output" value="8,420" unit="units" change="6.8%" positive note="vs. target" icon={PackageCheck}/>
          <Metric label="Asset availability" value="96.4" unit="%" change="0.8%" positive note="vs. previous period" icon={Cpu}/>
          <Metric label="Quality pass rate" value="98.2" unit="%" change="0.3%" positive note="vs. previous period" icon={ShieldCheck}/>
        </div>

        <div className="dashboard-grid">
          <section className="panel production-panel">
            <div className="panel-header"><div><h3>Production performance</h3><p>Hourly output against production target</p></div><div className="legend"><span><i className="legend-output"/> Actual output</span><span><i className="legend-target"/> Target</span><button className="more-button" onClick={() => notify("Chart options are available in the full product.")}><MoreHorizontal size={19}/></button></div></div>
            <div className="chart-summary"><strong>8,420 <small>units</small></strong><span className="positive-text"><ArrowUpRight size={14}/> 6.8%</span><span className="muted">above target</span></div>
            <div className="chart-wrap"><ResponsiveContainer width="100%" height="100%"><AreaChart data={productionData} margin={{top:8,right:4,left:-20,bottom:0}}><defs><linearGradient id="outputFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#16b89a" stopOpacity={0.24}/><stop offset="100%" stopColor="#16b89a" stopOpacity={0}/></linearGradient></defs><CartesianGrid stroke="#edf0f2" vertical={false}/><XAxis dataKey="time" axisLine={false} tickLine={false} tick={{fill:"#929ba5",fontSize:11}} dy={10}/><YAxis axisLine={false} tickLine={false} tick={{fill:"#929ba5",fontSize:11}}/><Tooltip contentStyle={{border:"1px solid #e9edef",borderRadius:10,fontSize:12,boxShadow:"0 8px 24px #162d3b12"}}/><Area type="monotone" dataKey="target" stroke="#b8c2cb" strokeWidth={2} strokeDasharray="5 5" fill="transparent"/><Area type="monotone" dataKey="output" stroke="#13a88c" strokeWidth={2.5} fill="url(#outputFill)" activeDot={{r:5,strokeWidth:0}}/></AreaChart></ResponsiveContainer></div>
            <div className="chart-foot"><span><i className="legend-output"/> Production line aggregate</span><span>Shift A · 06:00–17:00</span></div>
          </section>

          <section className="panel status-panel">
            <div className="panel-header"><div><h3>Asset health</h3><p>Live condition monitoring</p></div><button className="text-button" onClick={() => setActive("Asset intelligence")}>View assets <ChevronRight size={14}/></button></div>
            <div className="asset-health-score"><div className="score-ring"><div><b>96.4</b><small>%</small></div></div><div><b>Fleet health score</b><p>Across 24 connected assets</p><span className="positive-text"><ArrowUpRight size={13}/> 1.2% this week</span></div></div>
            <div className="health-breakdown"><div><span><i className="dot-green"/> Healthy</span><b>21 <small>assets</small></b><div className="health-track"><i style={{width:"87.5%"}}/></div></div><div><span><i className="dot-amber"/> Warning</span><b>2 <small>assets</small></b><div className="health-track"><i className="amber-bar" style={{width:"8.3%"}}/></div></div><div><span><i className="dot-red"/> Critical</span><b>1 <small>asset</small></b><div className="health-track"><i className="red-bar" style={{width:"4.2%"}}/></div></div></div>
            <div className="status-foot"><span><Activity size={14}/> Monitoring active</span><span>Last sync 10:42:18</span></div>
          </section>
        </div>

        <div className="lower-grid">
          <section className="panel machine-panel" id="asset-panel">
            <div className="panel-header"><div><h3>Asset intelligence</h3><p>Condition signals and predictive indicators</p></div><button className="text-button" onClick={() => setActive("Asset intelligence")}>All assets <ChevronRight size={14}/></button></div>
            <div className="machine-layout">
              <div className="machine-list">{filteredMachines.map(m => <button key={m.id} onClick={() => setSelected(m.id)} className={`machine-row ${selected === m.id ? "selected" : ""}`}><div className={`machine-icon ${m.status.toLowerCase()}`}><Cpu size={17}/></div><div className="machine-name"><b>{m.id}</b><span>{m.name}</span></div><span className={`status-pill ${m.status.toLowerCase()}`}>{m.status}</span></button>)}{filteredMachines.length === 0 && <div className="empty-search">No matching assets found.</div>}</div>
              <div className="machine-detail"><div className="detail-top"><div><span className="detail-label">SELECTED ASSET</span><h4>{currentMachine.name}</h4><p>{currentMachine.area} · {currentMachine.id}</p></div><span className={`status-pill ${currentMachine.status.toLowerCase()}`}>{currentMachine.status}</span></div><div className="machine-health"><div><span>Condition score</span><b>{currentMachine.health}<small>/100</small></b></div><div className="condition-track"><i style={{width:`${currentMachine.health}%`,background:currentMachine.health < 50 ? "#e15b55" : currentMachine.health < 80 ? "#d99a3c" : "#16aa8e"}}/></div></div><div className="telemetry-grid"><div><Thermometer size={15}/><span>Temperature</span><b>{currentMachine.temp}</b></div><div><Activity size={15}/><span>Vibration</span><b>{currentMachine.vibration}</b></div><div><Clock3 size={15}/><span>Runtime</span><b>{currentMachine.runtime}</b></div></div><div className={`diagnostic-note ${currentMachine.status.toLowerCase()}`}><AlertTriangle size={16}/><span><b>Condition insight</b>{currentMachine.issue}</span></div><button className="detail-action" onClick={() => notify(`Asset report for ${currentMachine.id} opened in this demo.`)}>View asset report <ChevronRight size={15}/></button></div>
            </div>
          </section>

          <section className="panel actions-panel">
            <div className="panel-header"><div><h3>Recommended actions</h3><p>Prioritised operational queue</p></div><span className="action-count">{actions.length} open</span></div>
            <div className="action-list">{(showAll ? actions : actions.slice(0,3)).map(a => <div className="action-item" key={a.id}><div className={`priority-mark ${a.priority.toLowerCase()}`}/><div className="action-content"><div className="action-title-row"><b>{a.title}</b><span className={`priority-label ${a.priority.toLowerCase()}`}>{a.priority}</span></div><p>{a.detail}</p><div className="action-meta"><span>{a.owner}</span><i/> <span>{a.due}</span></div></div><button className="complete-button" title="Mark complete" onClick={() => completeAction(a.id)}><Check size={15}/></button></div>)}{actions.length === 0 && <div className="empty-actions"><Check size={22}/><b>You're all caught up</b><span>No pending recommended actions.</span></div>}</div>
            {actions.length > 3 && <button className="view-queue" onClick={() => setShowAll(!showAll)}>{showAll ? "Show less" : "View all actions"} <ChevronRight size={14}/></button>}
            <div className="human-note"><ShieldCheck size={15}/><span>Recommendations require operator review before execution.</span></div>
          </section>
        </div>

        <section className="panel activity-panel">
          <div className="panel-header"><div><h3>Operations activity</h3><p>Recent events across your factory floor</p></div><div className="activity-tabs">{["All activity","Alerts","System"].map(t => <button key={t} className={activityTab === t ? "tab-active" : ""} onClick={() => setActivityTab(t)}>{t}</button>)}</div></div>
          <div className="activity-table"><div className="table-head"><span>EVENT</span><span>SOURCE</span><span>TIME</span><span>STATUS</span></div>
            {(activityTab === "Alerts" ? [
              ["Abnormal temperature detected","MTR-07 · Utilities","10:38 AM","Investigating","alert"],
              ["Vibration threshold approaching","CNC-04 · Line A","09:52 AM","Monitoring","warning"]
            ] : activityTab === "System" ? [
              ["Telemetry synchronisation complete","Data ingestion service","10:42 AM","Successful","success"],
              ["Factory Brain health check passed","Intelligence engine","10:40 AM","Successful","success"]
            ] : [
              ["Abnormal temperature detected","MTR-07 · Utilities","10:38 AM","Investigating","alert"],
              ["Telemetry synchronisation complete","Data ingestion service","10:42 AM","Successful","success"],
              ["Vibration threshold approaching","CNC-04 · Line A","09:52 AM","Monitoring","warning"],
              ["Quality inspection batch completed","Line B · Quality","09:26 AM","Successful","success"]
            ]).map((r:any,i) => <div className="table-row" key={i}><span className="event-name"><i className={`event-dot ${r[4]}`}/>{r[0]}</span><span>{r[1]}</span><span>{r[2]}</span><span><em className={`event-status ${r[4]}`}>{r[3]}</em></span></div>)}
          </div>
        </section>
        <footer className="footer"><span>© 2026 SynForge Intelligence. Factory Brain prototype.</span><span><span className="live-dot"/> Demo environment <i/> Built for connected manufacturing</span></footer>
      </div>
    </section>

    {assistantOpen && <div className="assistant-backdrop" onClick={() => setAssistantOpen(false)}><section className="assistant-drawer" onClick={e => e.stopPropagation()}><div className="assistant-head"><div className="assistant-avatar"><Bot size={20}/></div><div><b>Operations Advisor</b><span><i className="live-dot"/> Diagnostic console · Demo mode</span></div><button onClick={() => setAssistantOpen(false)}><X size={19}/></button></div><div className="assistant-body"><div className="assistant-intro"><span className="assistant-spark"><Sparkles size={20}/></span><h3>Plant diagnostics &amp; context.</h3><p>Query production metrics, asset health, anomalies, or recommended next steps.</p></div><div className="chat-message bot-message"><span className="bot-mini"><Bot size={14}/></span><div>{assistantReply}<small>Operations Advisor · Just now</small></div></div><div className="suggestion-chips"><button onClick={() => setAssistantText("What needs immediate attention?")}>What needs attention?</button><button onClick={() => setAssistantText("Summarise today's production.")}>Production summary</button><button onClick={() => setAssistantText("Explain the MTR-07 anomaly.")}>Explain MTR-07</button></div></div><div className="assistant-input"><input value={assistantText} onChange={e => setAssistantText(e.target.value)} onKeyDown={e => e.key === "Enter" && askAssistant()} placeholder="Query plant telemetry..."/><button onClick={askAssistant}><Sparkles size={16}/></button><small>Demo responses use illustrative sample data. Verify recommendations with your team.</small></div></section></div>}
    {toast && <div className="toast"><Check size={16}/>{toast}</div>}
  </main>;
}