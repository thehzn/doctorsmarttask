import { useState, useEffect, useRef } from "react";

// ─── Data ───────────────────────────────────────────────────────────────────

const weekLabels = ["Mon", "Tue", "Wed", "Thurs", "Fri", "Sat", "Sun"];

const statsData = {
  heartRate:     [180, 160, 190, 140, 170, 150, 200],
  bloodPressure: [120, 130, 110, 150, 140, 120, 160],
  bloodSugar:    [90,   80,  95,  70,  85,  75, 100],
};

const vitals = [
  {
    id: "heart",
    icon: "❤",
    label: "Heart Rate",
    value: "72",
    unit: "Bpm",
    color: "#22c55e",
    chartColor: "rgba(34,197,94,",
    sparkData: [30,55,45,70,60,80,50,75,40,65,55,80,45,70,60],
  },
  {
    id: "sugar",
    icon: "🩸",
    label: "Blood Sugar",
    value: "110",
    unit: "mg/dl",
    color: "#ef4444",
    chartColor: "rgba(239,68,68,",
    sparkData: [20,40,35,60,50,80,55,75,40,65,70,85,50,75,60],
  },
  {
    id: "bp",
    icon: "💙",
    label: "Blood Pressure",
    value: "118/78",
    unit: "mmHg",
    color: "#3b82f6",
    chartColor: "rgba(59,130,246,",
    sparkData: [25,45,40,65,55,75,50,70,45,60,65,80,55,70,60],
  },
];

const navItems = [
  { icon: "🏠", label: "Dashboard", active: true },
  { icon: "📋", label: "Health Reports" },
  { icon: "💊", label: "Prescription" },
  { icon: "📅", label: "Appointments" },
  { icon: "📁", label: "Medical History" },
  { icon: "🧪", label: "Upcoming Tests" },
  { icon: "⚙️", label: "Settings" },
];

const notifications = [
  "Daily goals left",
  "Daily goals left",
  "Daily goals left",
];

const calendarDays = [11, 12, 13, 14, 15, 16, 17, 18];

// ─── Sub-components ──────────────────────────────────────────────────────────

function StatsChart() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const W = canvas.width;
    const H = canvas.height;

    ctx.clearRect(0, 0, W, H);

    const datasets = [
      { data: statsData.heartRate,     color: "#ef4444", label: "Heart Rate" },
      { data: statsData.bloodPressure, color: "#3b82f6", label: "Blood Pressure" },
      { data: statsData.bloodSugar,    color: "#22c55e", label: "Blood Sugar" },
    ];

    const padL = 40, padR = 20, padT = 20, padB = 30;
    const chartW = W - padL - padR;
    const chartH = H - padT - padB;

    // Y axis grid lines
    const yTicks = [30, 60, 90, 120, 150, 180, 210];
    ctx.strokeStyle = "#e5e7eb";
    ctx.lineWidth = 0.5;
    ctx.font = "10px system-ui";
    ctx.fillStyle = "#9ca3af";
    yTicks.forEach((v) => {
      const y = padT + chartH - ((v - 30) / 180) * chartH;
      ctx.beginPath();
      ctx.moveTo(padL, y);
      ctx.lineTo(W - padR, y);
      ctx.stroke();
      ctx.fillText(v, 4, y + 4);
    });

    // X axis labels
    ctx.fillStyle = "#9ca3af";
    weekLabels.forEach((lbl, i) => {
      const x = padL + (i / (weekLabels.length - 1)) * chartW;
      ctx.fillText(lbl, x - 8, H - 6);
    });

    // Draw smooth curves
    datasets.forEach(({ data, color }) => {
      ctx.beginPath();
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.lineJoin = "round";

      data.forEach((v, i) => {
        const x = padL + (i / (data.length - 1)) * chartW;
        const y = padT + chartH - ((v - 30) / 180) * chartH;
        if (i === 0) ctx.moveTo(x, y);
        else {
          const px = padL + ((i - 1) / (data.length - 1)) * chartW;
          const py = padT + chartH - ((data[i - 1] - 30) / 180) * chartH;
          const cpx = (px + x) / 2;
          ctx.bezierCurveTo(cpx, py, cpx, y, x, y);
        }
      });
      ctx.stroke();
    });
  }, []);

  return (
    <canvas
      ref={canvasRef}
      width={420}
      height={200}
      style={{ width: "100%", height: 200 }}
      role="img"
      aria-label="Line chart showing heart rate, blood pressure, and blood sugar over the week"
    />
  );
}

function SparkChart({ data, chartColor }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const W = canvas.width;
    const H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    const max = Math.max(...data);
    const min = Math.min(...data);
    const range = max - min || 1;

    const pts = data.map((v, i) => ({
      x: (i / (data.length - 1)) * W,
      y: H - 8 - ((v - min) / range) * (H - 16),
    }));

    // Fill area
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, chartColor + "0.5)");
    grad.addColorStop(1, chartColor + "0)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(0, H);
    pts.forEach(({ x, y }, i) => {
      if (i === 0) ctx.lineTo(x, y);
      else {
        const prev = pts[i - 1];
        const cpx = (prev.x + x) / 2;
        ctx.bezierCurveTo(cpx, prev.y, cpx, y, x, y);
      }
    });
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();

    // Line
    ctx.beginPath();
    ctx.strokeStyle = chartColor + "0.9)";
    ctx.lineWidth = 2;
    pts.forEach(({ x, y }, i) => {
      if (i === 0) ctx.moveTo(x, y);
      else {
        const prev = pts[i - 1];
        const cpx = (prev.x + x) / 2;
        ctx.bezierCurveTo(cpx, prev.y, cpx, y, x, y);
      }
    });
    ctx.stroke();
  }, [data, chartColor]);

  return (
    <canvas
      ref={canvasRef}
      width={300}
      height={80}
      style={{ width: "100%", height: 80 }}
      role="img"
      aria-label="Sparkline chart"
    />
  );
}

function VitalCard({ vital }) {
  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 16,
        padding: "14px 16px 0",
        border: "1px solid #f0f0f0",
        overflow: "hidden",
        flex: 1,
        minWidth: 0,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 4,
        }}
      >
        <span style={{ fontSize: 11, color: "#6b7280", fontWeight: 500 }}>
          {vital.label}
        </span>
        <span
          style={{
            fontSize: 10,
            background: "#6366f1",
            color: "#fff",
            borderRadius: 20,
            padding: "2px 8px",
            fontWeight: 500,
          }}
        >
          Today ▾
        </span>
      </div>
      <div
        style={{
          fontSize: 28,
          fontWeight: 700,
          color: vital.color,
          lineHeight: 1.1,
          marginBottom: 2,
        }}
      >
        {vital.value}{" "}
        <span style={{ fontSize: 14, fontWeight: 400, color: "#9ca3af" }}>
          {vital.unit}
        </span>
      </div>
      <SparkChart data={vital.sparkData} chartColor={vital.chartColor} />
    </div>
  );
}

function AppointmentCard() {
  const [selectedDay, setSelectedDay] = useState(14);

  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 16,
        padding: 16,
        border: "1px solid #f0f0f0",
        minWidth: 220,
        maxWidth: 260,
      }}
    >
      <p
        style={{
          fontSize: 11,
          color: "#9ca3af",
          marginBottom: 10,
          fontWeight: 500,
        }}
      >
        book your next appointment
      </p>

      {/* Doctor info */}
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
        <div
          style={{
            width: 40,
            height: 40,
            borderRadius: "50%",
            background: "linear-gradient(135deg,#f9a8d4,#c084fc)",
            flexShrink: 0,
          }}
        />
        <div>
          <p style={{ fontSize: 13, fontWeight: 600, color: "#111", margin: 0 }}>
            Charles De kock
          </p>
          <p style={{ fontSize: 11, color: "#9ca3af", margin: 0 }}>Cardiologist</p>
          <p style={{ fontSize: 10, color: "#9ca3af", margin: 0 }}>
            📅 15 Apr, 2025 &nbsp; 🕙 10:30
          </p>
        </div>
      </div>

      {/* Action buttons */}
      <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
        <button
          style={{
            flex: 1,
            padding: "5px 0",
            borderRadius: 20,
            border: "1px solid #e5e7eb",
            background: "#fff",
            fontSize: 11,
            color: "#6b7280",
            cursor: "pointer",
            fontWeight: 500,
          }}
        >
          📞 Call
        </button>
        <button
          style={{
            flex: 1,
            padding: "5px 0",
            borderRadius: 20,
            border: "1px solid #e5e7eb",
            background: "#fff",
            fontSize: 11,
            color: "#6b7280",
            cursor: "pointer",
            fontWeight: 500,
          }}
        >
          💬 Text
        </button>
      </div>

      {/* Calendar */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 8,
        }}
      >
        <span style={{ fontSize: 12, fontWeight: 600, color: "#111" }}>Schedule</span>
        <span style={{ fontSize: 11, color: "#6b7280" }}>‹ Apr ›</span>
      </div>
      <div
        style={{
          display: "flex",
          gap: 4,
          marginBottom: 14,
          justifyContent: "space-between",
        }}
      >
        {calendarDays.map((d) => (
          <button
            key={d}
            onClick={() => setSelectedDay(d)}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 26,
              height: 26,
              borderRadius: "50%",
              border: "none",
              background: selectedDay === d ? "#6366f1" : "transparent",
              color: selectedDay === d ? "#fff" : "#374151",
              fontSize: 11,
              fontWeight: selectedDay === d ? 700 : 400,
              cursor: "pointer",
            }}
          >
            {d}
          </button>
        ))}
      </div>

      <button
        style={{
          width: "100%",
          padding: "8px 0",
          borderRadius: 20,
          border: "none",
          background: "#6366f1",
          color: "#fff",
          fontSize: 12,
          fontWeight: 600,
          cursor: "pointer",
        }}
      >
        Book Appointment
      </button>
    </div>
  );
}

// ─── Main Component ──────────────────────────────────────────────────────────

export default function ClinicDashboard2() {
  const [darkMode, setDarkMode] = useState(true);
  const [activeNav, setActiveNav] = useState("Dashboard");

  const sidebarBg = darkMode ? "#312e81" : "#4338ca";
  const mainBg = darkMode ? "#0f172a" : "#f8fafc";

  return (
    <div
      style={{
        display: "flex",
        height: "100vh",
        minHeight: 600,
        fontFamily: "system-ui, -apple-system, sans-serif",
        background: mainBg,
        borderRadius: 20,
        overflow: "hidden",
        border: "1px solid #e5e7eb",
      }}
    >
      {/* ── Sidebar ── */}
      <aside
        style={{
          width: 200,
          minWidth: 200,
          background: sidebarBg,
          display: "flex",
          flexDirection: "column",
          padding: "20px 0",
        }}
      >
        <div style={{ flex: 1 }}>
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => setActiveNav(item.label)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                width: activeNav === item.label ? "calc(100% - 16px)" : "100%",
                padding: "11px 20px",
                background:
                  activeNav === item.label
                    ? "rgba(255,255,255,0.15)"
                    : "transparent",
                border: "none",
                borderRadius: activeNav === item.label ? 8 : 0,
                margin: activeNav === item.label ? "0 8px" : 0,
                color: activeNav === item.label ? "#fff" : "rgba(255,255,255,0.65)",
                fontSize: 13,
                fontWeight: activeNav === item.label ? 600 : 400,
                cursor: "pointer",
                textAlign: "left",
              }}
            >
              <span style={{ fontSize: 15 }}>{item.icon}</span>
              {item.label}
            </button>
          ))}
        </div>

        {/* Log Out */}
        <button
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            width: "100%",
            padding: "11px 20px",
            background: "transparent",
            border: "none",
            color: "rgba(255,255,255,0.55)",
            fontSize: 13,
            cursor: "pointer",
            textAlign: "left",
            marginBottom: 8,
          }}
        >
          <span>↩</span> Log Out
        </button>

        {/* Theme toggle */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            padding: "0 20px 8px",
          }}
        >
          <span style={{ fontSize: 11, color: "rgba(255,255,255,0.6)" }}>Light</span>
          <button
            onClick={() => setDarkMode((v) => !v)}
            style={{
              width: 40,
              height: 22,
              borderRadius: 11,
              background: darkMode ? "#6366f1" : "#d1d5db",
              border: "none",
              cursor: "pointer",
              position: "relative",
              transition: "background 0.2s",
            }}
          >
            <span
              style={{
                position: "absolute",
                top: 3,
                left: darkMode ? 21 : 3,
                width: 16,
                height: 16,
                borderRadius: "50%",
                background: "#fff",
                transition: "left 0.2s",
              }}
            />
          </button>
          <span style={{ fontSize: 11, color: "rgba(255,255,255,0.6)" }}>Dark</span>
        </div>
      </aside>

      {/* ── Main ── */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "auto" }}>
        {/* Top bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "14px 24px",
            borderBottom: "1px solid #f0f0f0",
            background: "#fff",
          }}
        >
          {/* Search */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              background: "#f9fafb",
              borderRadius: 8,
              padding: "6px 12px",
              border: "1px solid #e5e7eb",
              width: 200,
            }}
          >
            <span style={{ color: "#9ca3af", fontSize: 14 }}>🔍</span>
            <input
              placeholder="Search Transactions"
              style={{
                border: "none",
                background: "transparent",
                outline: "none",
                fontSize: 12,
                color: "#374151",
                width: "100%",
              }}
            />
          </div>

          {/* Notifications */}
          <div
            style={{
              background: "#f0fdf4",
              border: "1px solid #bbf7d0",
              borderRadius: 8,
              padding: "6px 12px",
              fontSize: 11,
              color: "#166534",
            }}
          >
            {notifications.map((n, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 16,
                }}
              >
                <span>{n}</span>
                <span style={{ cursor: "pointer", fontWeight: 700 }}>✕</span>
              </div>
            ))}
          </div>

          {/* User */}
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 18, color: "#9ca3af", cursor: "pointer" }}>💬</span>
            <span style={{ fontSize: 18, color: "#9ca3af", cursor: "pointer" }}>🔔</span>
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: "50%",
                background: "linear-gradient(135deg,#fbbf24,#f59e0b)",
                overflow: "hidden",
              }}
            />
            <div>
              <p style={{ fontSize: 12, fontWeight: 600, margin: 0, color: "#111" }}>
                Jerry Jacob
              </p>
              <p style={{ fontSize: 10, color: "#9ca3af", margin: 0 }}>
                jerryjacob@gmail.com
              </p>
            </div>
            <select
              style={{
                fontSize: 10,
                border: "1px solid #e5e7eb",
                borderRadius: 6,
                padding: "3px 6px",
                color: "#6b7280",
                background: "#fff",
              }}
            >
              <option>May 2026</option>
            </select>
          </div>
        </div>

        {/* Content */}
        <div style={{ flex: 1, padding: "20px 24px", background: mainBg }}>
          <h1 style={{ fontSize: 24, fontWeight: 700, color: "#111", margin: 0 }}>
            Dashboard
          </h1>
          <p style={{ fontSize: 13, color: "#6b7280", marginBottom: 20 }}>
            Welcome back, Jerry
          </p>

          {/* Middle row: stats chart + appointment */}
          <div style={{ display: "flex", gap: 16, marginBottom: 16, alignItems: "flex-start" }}>
            {/* Stats Chart */}
            <div
              style={{
                flex: 1,
                background: "#fff",
                borderRadius: 16,
                padding: 16,
                border: "1px solid #f0f0f0",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 8,
                }}
              >
                <span style={{ fontSize: 13, fontWeight: 600, color: "#111" }}>
                  Statistics
                </span>
                <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                  {[
                    { label: "Heart Rate", color: "#ef4444" },
                    { label: "Blood Pressure", color: "#3b82f6" },
                    { label: "Blood Sugar", color: "#22c55e" },
                  ].map((l) => (
                    <span
                      key={l.label}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 4,
                        fontSize: 10,
                        color: "#6b7280",
                      }}
                    >
                      <span
                        style={{
                          width: 8,
                          height: 8,
                          borderRadius: "50%",
                          background: l.color,
                          display: "inline-block",
                        }}
                      />
                      {l.label}
                    </span>
                  ))}
                  <select
                    style={{
                      fontSize: 10,
                      border: "1px solid #e5e7eb",
                      borderRadius: 20,
                      padding: "2px 8px",
                      color: "#6b7280",
                      background: "#fff",
                    }}
                  >
                    <option>This Week</option>
                  </select>
                </div>
              </div>
              <StatsChart />
            </div>

            {/* Appointment card */}
            <AppointmentCard />
          </div>

          {/* Bottom row: vital cards */}
          <div style={{ display: "flex", gap: 16 }}>
            {vitals.map((v) => (
              <VitalCard key={v.id} vital={v} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}