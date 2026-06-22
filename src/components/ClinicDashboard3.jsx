import{ useState } from "react";

export default function ClinicDashboard3() {
  const [activeTab, setActiveTab] = useState("Tracker");

  // Left Sidebar Navigation
  const sidebarItems = [
    { icon: "✳️", label: "Dashboard", active: true },
    { icon: "🩸", label: "SpO2" },
    { icon: "💊", label: "Rx" },
    { icon: "📉", label: "BMD" },
    { icon: "❤️", label: "Pulse" },
    { icon: "🩺", label: "Checkup" },
    { icon: "🧬", label: "Genetics" },
  ];

  const subTabs = ["Tracker", "MedicalAnalytics", "FitnessMetrics", "PatientInsights", "AI Healthcare"];

  return (
    <div
      style={{
        display: "flex",
        background: "#f3f4f6",
        fontFamily: "system-ui, -apple-system, sans-serif",
        minHeight: "100vh",
        width: "100%",
        color: "#1f2937",
        boxSizing: "border-box",
        padding: "12px",
      }}
    >
      {/* 1. VERTICAL COMPACT SIDEBAR */}
      <aside
        style={{
          width: "72px",
          background: "#ffffff",
          borderRadius: "24px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          padding: "20px 0",
          boxShadow: "0 4px 6px -1px rgba(0,0,0,0.05)",
          marginRight: "16px",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "16px", alignItems: "center" }}>
          {sidebarItems.map((item, idx) => (
            <button
              key={idx}
              title={item.label}
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "14px",
                border: "none",
                background: item.active ? "#ccff00" : "transparent",
                fontSize: "18px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "all 0.2s",
              }}
            >
              {item.icon}
            </button>
          ))}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <button style={{ border: "none", background: "none", cursor: "pointer", fontSize: "16px" }}>⛶</button>
          <button style={{ border: "none", background: "none", cursor: "pointer", fontSize: "16px" }}>↙</button>
        </div>
      </aside>

      {/* MAIN CONTAINER */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "16px" }}>
        
        {/* 2. TOP HEADER BAR */}
        <header
          style={{
            background: "#ffffff",
            borderRadius: "20px",
            padding: "12px 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            boxShadow: "0 2px 4px rgba(0,0,0,0.02)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "8px", background: "#ccff00", padding: "6px 14px", borderRadius: "20px", fontWeight: "600", fontSize: "13px" }}>
            <span style={{ fontSize: "14px" }}>🟢</span> Orbix Studio <span style={{ color: "#666", fontWeight: "400" }}>Dashboard</span> ↕
          </div>
          <div style={{ display: "flex", gap: "24px", color: "#666", fontSize: "14px" }}>
            <span>🔗</span> <span>⚙️</span> <span>✔️</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <span>🤍</span> <span>🔔</span>
            <span style={{ fontSize: "13px", fontWeight: "500", background: "#f3f4f6", padding: "6px 12px", borderRadius: "12px" }}>Sat, 26 Aug ⚫</span>
            <button style={{ background: "#111", color: "#fff", border: "none", width: "32px", height: "32px", borderRadius: "50%", cursor: "pointer" }}>☰</button>
          </div>
        </header>

        {/* 3. DASHBOARD CONTENT GRID */}
        <main style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
          
          {/* LEFT COL: MAIN TRACKER & ANALYTICS */}
          <div style={{ flex: "2 1 600px", display: "flex", flexDirection: "column", gap: "16px" }}>
            
            {/* MAIN ANALYTICS CARD */}
            <div style={{ background: "#ffffff", borderRadius: "24px", padding: "24px", boxShadow: "0 4px 6px rgba(0,0,0,0.02)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "16px" }}>
                <div>
                  <h1 style={{ margin: 0, fontSize: "28px", fontWeight: "700" }}>Dashboard</h1>
                  <p style={{ margin: "4px 0 0 0", color: "#6b7280", fontSize: "14px" }}>Health Records</p>
                </div>
                <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                  <span style={{ fontSize: "13px", color: "#6b7280" }}>📅 Sep 02 - Sep 09 ↕</span>
                  <span style={{ fontSize: "13px", color: "#6b7280" }}>🕒 24h ↕</span>
                  <button style={{ background: "#111", color: "#fff", border: "none", borderRadius: "20px", padding: "6px 14px", fontSize: "12px", cursor: "pointer", display: "flex", alignItems: "center", gap: "6px" }}>
                    Weekly ➡️
                  </button>
                </div>
              </div>

              {/* CARD METRICS SUMMARY */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: "1px solid #f3f4f6" }}>
                <div style={{ display: "flex", gap: "24px", alignItems: "center" }}>
                  <span style={{ background: "#ccff00", padding: "4px 12px", borderRadius: "12px", fontSize: "12px", fontWeight: "600" }}>Analytics</span>
                  <div>
                    <span style={{ fontSize: "20px", fontWeight: "700" }}>09.45</span> <span style={{ fontSize: "11px", background: "#e8ffb3", padding: "2px 6px", borderRadius: "8px" }}>⏱️ 30min</span>
                  </div>
                  <div>
                    <span style={{ fontSize: "20px", fontWeight: "700" }}>98.57°</span> <span style={{ fontSize: "11px", background: "#e8ffb3", padding: "2px 6px", borderRadius: "8px" }}>⚡ 10min</span>
                  </div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", fontSize: "12px", color: "#9ca3af", textAlign: "right" }}>
                  <span>+</span> <span>_</span>
                </div>
              </div>

              {/* SPARK BAR CHART (SVG) */}
              <div style={{ position: "relative", height: "140px", margin: "20px 0" }}>
                <span style={{ position: "absolute", top: 0, left: 0, fontSize: "11px", color: "#9ca3af" }}>10%</span>
                <span style={{ position: "absolute", top: "45%", left: 0, fontSize: "11px", color: "#9ca3af" }}>05%</span>
                <span style={{ position: "absolute", bottom: 0, left: 0, fontSize: "11px", color: "#9ca3af" }}>00%</span>
                
                <span style={{ position: "absolute", top: "15%", left: "33%", fontSize: "11px", color: "#22c55e", fontWeight: "600" }}>3.62%</span>

                <svg viewBox="0 0 500 120" width="100%" height="100%" preserveAspectRatio="none" style={{ paddingLeft: "30px" }}>
                  {[30, 45, 25, 40, 50, 95, 60, 40, 35, 20, 15, 30, 25, 42, 55].map((val, idx) => (
                    <rect
                      key={idx}
                      x={idx * 32 + 10}
                      y={120 - val}
                      width="14"
                      height={val}
                      rx="4"
                      fill={idx === 5 ? "#ccff00" : "#e5e7eb"}
                    />
                  ))}
                </svg>
              </div>

              {/* BAR CHART LABELS */}
              <div style={{ display: "flex", justifyContent: "space-between", paddingLeft: "30px", fontSize: "10px", color: "#9ca3af", marginBottom: "20px" }}>
                <span>Jan</span> <span>Mar</span> <span>May</span> <span>Jul</span>
              </div>

              {/* SUB TABS */}
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                {subTabs.map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    style={{
                      border: "none",
                      background: activeTab === tab ? "#ccff00" : "#f3f4f6",
                      padding: "8px 16px",
                      borderRadius: "20px",
                      fontSize: "12px",
                      fontWeight: "500",
                      cursor: "pointer",
                    }}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            {/* LOWER HUB: BODY MAPPING & WEEKLY ACTIVITY */}
            <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
              
              {/* BODY METRIC CARD */}
              <div style={{ flex: "1 1 240px", background: "#ccff00", borderRadius: "24px", padding: "20px", display: "flex", flexDirection: "column", justifyContent: "space-between", minHeight: "220px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: "12px", background: "rgba(255,255,255,0.5)", padding: "4px 10px", borderRadius: "12px", fontWeight: "600" }}>↗ 06%</span>
                  <div style={{ display: "flex", gap: "4px" }}>
                    <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#111" }}></span>
                    <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "rgba(0,0,0,0.2)" }}></span>
                    <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "rgba(0,0,0,0.2)" }}></span>
                  </div>
                </div>
                
                {/* Center Content: Minimalist Human Muscle Map Vector */}
                <div style={{ display: "flex", justifyContent: "center", margin: "10px 0" }}>
                  <svg width="100" height="120" viewBox="0 0 64 120" fill="none" stroke="#111" strokeWidth="1.2">
                    {/* Head */}
                    <circle cx="32" cy="12" r="7" />
                    {/* Spine / Torso */}
                    <line x1="32" y1="19" x2="32" y2="55" />
                    <path d="M18 32 Q32 24 46 32" strokeLinecap="round" />
                    <path d="M20 55 L44 55" />
                    {/* Arms */}
                    <path d="M18 32 Q14 50 12 65" />
                    <path d="M46 32 Q50 50 52 65" />
                    {/* Legs */}
                    <path d="M24 55 L20 95 L18 115" />
                    <path d="M40 55 L44 95 L46 115" />
                  </svg>
                </div>

                <div>
                  <span style={{ fontSize: "12px", color: "#444" }}>db</span>
                  <h2 style={{ margin: "2px 0 0 0", fontSize: "32px", fontWeight: "800" }}>10.57</h2>
                </div>
              </div>

              {/* DOT MATRIX TIMELINE CARD */}
              <div style={{ flex: "1 1 240px", background: "#ffffff", borderRadius: "24px", padding: "20px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: "11px", background: "#e8ffb3", padding: "4px 8px", borderRadius: "10px", fontWeight: "600" }}>↗ 278%</span>
                </div>

                {/* Dot Matrix Plot */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", height: "90px", padding: "0 10px" }}>
                  {[20, 40, 60, 80, 50, 30, 20].map((val, i) => (
                    <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px" }}>
                      <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: i === 3 ? "#ccff00" : "#e5e7eb" }}></div>
                      <div style={{ width: "8px", height: `${val}px`, background: i === 3 ? "#ccff00" : "#f3f4f6", borderRadius: "4px" }}></div>
                    </div>
                  ))}
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "11px", color: "#9ca3af", fontWeight: "500", marginTop: "10px" }}>
                  <span>S</span> <span>M</span> <span>T</span> <span>W</span> <span>T</span> <span>F</span> <span>S</span>
                </div>
              </div>

            </div>
          </div>

          {/* RIGHT COL: MISC HEALTH VITALS */}
          <div style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: "16px" }}>
         
            {/* 2-COLUMN WRAPPER CONTAINER */}
<div style={{ display: "flex", gap: "16px", width: "100%" }}>
  
  {/* COLUMN 1: OXYGEN & BPM (Stacked vertically) */}
  <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "16px" }}>
    
    {/* Oxygen Card */}
    <div style={{ background: "#ffffff", borderRadius: "24px", padding: "20px", boxShadow: "0 4px 6px rgba(0,0,0,0.02)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", color: "#6b7280", fontSize: "12px", marginBottom: "8px" }}>
        <span>Oxygen</span>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
        <h1 style={{ margin: 0, fontSize: "40px", fontWeight: "700" }}>97.5%</h1>
      </div>
      <div style={{ fontSize: "11px", color: "#9ca3af", marginTop: "4px" }}>
        <span>± 0.2% from last week</span>
      </div>
    </div>

    {/* BPM Card */}
    <div style={{ background: "#e0f2fe", borderRadius: "24px", padding: "20px" }}>
      <span style={{ fontSize: "11px", color: "#0369a1" }}>12:02</span>
      <h1 style={{ margin: "4px 0", fontSize: "36px", fontWeight: "700", color: "#0c4a6e" }}>
        89 <span style={{ fontSize: "16px", fontWeight: "400" }}>bpm</span>
      </h1>
      <p style={{ margin: 0, fontSize: "11px", color: "#0369a1" }}>± 0.2% from last week</p>
    </div>

  </div>

  {/* COLUMN 2: WELLNESS METRICS */}
  <div style={{ flex: 1 }}>
    
    <div style={{ background: "#ffffff", borderRadius: "24px", padding: "20px", height: "100%", boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
      <div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
          <span style={{ fontSize: "10px", fontWeight: "700", color: "#9ca3af", letterSpacing: "0.5px" }}>
            PERFECT WELLNESS METRICS BASED ON BLOCKCHAIN
          </span>
          <span style={{ fontSize: "16px", color: "#ccff00" }}>➕</span>
        </div>
        
        <div style={{ display: "flex", justifyContent: "space-between", color: "#6b7280", fontSize: "12px", marginBottom: "16px" }}>
          <span>⚫ Wellness</span> <span>⚫ News</span>
        </div>

        <div style={{ display: "flex", gap: "32px" }}>
          <div>
            <h1 style={{ margin: 0, fontSize: "32px", fontWeight: "700" }}>265</h1>
            <p style={{ margin: "2px 0 0 0", fontSize: "11px", color: "#9ca3af" }}>Calories Burned</p>
          </div>
          <div>
            <h1 style={{ margin: 0, fontSize: "32px", fontWeight: "700" }}>8</h1>
            <p style={{ margin: "2px 0 0 0", fontSize: "11px", color: "#9ca3af" }}>Workouts Completed</p>
          </div>
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginTop: "20px" }}>
        <h2 style={{ margin: 0, fontSize: "20px", fontWeight: "600" }}>
          19,365.29 <span style={{ fontSize: "11px", color: "#9ca3af" }}>KCAL Total</span>
        </h2>
        <div style={{ fontSize: "11px", color: "#22c55e", textAlign: "right" }}>
          ⚡ 24% <br /> <span style={{ color: "#9ca3af" }}>2d</span>
        </div>
      </div>
    </div>

  </div>
</div>

            {/* BREATHING INTERACTION BANNER */}
            <div style={{ background: "#f9fafb", border: "1px dashed #e5e7eb", borderRadius: "24px", padding: "24px", display: "flex", flexDirection: "column", justifyContent: "space-between", minHeight: "130px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <h3 style={{ margin: 0, fontSize: "20px", fontWeight: "700", width: "60%" }}>TAKE A BREATH NOW</h3>
                <p style={{ margin: 0, fontSize: "11px", color: "#9ca3af", textAlign: "right", width: "40%" }}>Wait 2 sec, and then take a deep breath!</p>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "16px" }}>
                <span style={{ fontSize: "11px", background: "#ffffff", padding: "4px 10px", borderRadius: "10px", border: "1px solid #e5e7eb" }}>35.m2 Breath Level is Normal now 12</span>
                <span style={{ fontSize: "14px" }}>🔘</span>
              </div>
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}