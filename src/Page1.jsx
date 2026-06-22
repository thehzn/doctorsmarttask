// import { useState } from "react";

// const navItems = [
//   { label: "Home", hasArrow: false },
//   { label: "Patient", hasArrow: false },
//   { label: "Department", hasArrow: true },
//   { label: "Reports", hasArrow: true },
//   { label: "ART", hasArrow: true },
//   { label: "Scheduler", hasArrow: true },
//   { label: "Billing", hasArrow: true },
//   { label: "Reports", hasArrow: true },
//   { label: "Systems", hasArrow: true },
// ];

// const bottomNavItems = [
//   { label: "Task", hasArrow: true },
//   { label: "Account", hasArrow: true },
// ];

// const summaryCards = [
//   { label: "My Inbox", value: 0, bg: "#e8837a" },
//   { label: "Announcements", value: 0, bg: "#2ec300" },
//   { label: "Patient Arrivals", value: 0, bg: "#c400d6" },
//   { label: "User with expired Licences", value: 0, bg: "#f0aa00" },
// ];

// const cryoData = [
//   {
//     label: "Embryo",
//     color: { inner: "#ff6b4a", outer: "#c93010" },
//     rows: [
//       { label: "Due for Annual renewal", value: 62 },
//       { label: "Due for Storage Expiry", value: 0 },
//     ],
//   },
//   {
//     label: "Sperm",
//     color: { inner: "#f06060", outer: "#a01010" },
//     rows: [
//       { label: "Due for Annual renewal", value: 13 },
//       { label: "Due for Storage Expiry", value: 0 },
//     ],
//   },
//   {
//     label: "Oocyte",
//     color: { inner: "#ff8060", outer: "#d03010" },
//     rows: [
//       { label: "Due for Annual renewal", value: 0 },
//       { label: "Due for Storage Expiry", value: 0 },
//     ],
//   },
// ];

// function MiniChart() {
//   return (
//     <svg viewBox="0 0 160 80" width="100%" height="80" preserveAspectRatio="none">
//       <polyline
//         points="0,75 40,68 80,55 110,30 140,10 160,5"
//         fill="none"
//         stroke="rgba(80,60,120,0.6)"
//         strokeWidth="1.5"
//       />
//     </svg>
//   );
// }

// function CryoIcon({ color }) {
//   return (
//     <span
//       style={{
//         width: 18,
//         height: 18,
//         borderRadius: "50%",
//         display: "inline-block",
//         background: `radial-gradient(circle at 40% 35%, ${color.inner}, ${color.outer})`,
//         flexShrink: 0,
//       }}
//     />
//   );
// }

// export default function ClinicDashboard1() {
//   const [activeNav, setActiveNav] = useState("Home");

//   return (
//     <div
//       style={{
//         display: "flex",
//         borderRadius: 16,
//         overflow: "hidden",
//         border: "0.5px solid #ddd",
//         minHeight: 600,
//         fontFamily: "system-ui, sans-serif",
//       }}
//     >
//       {/* Sidebar */}
//       <aside
//         style={{
//           width: 200,
//           minWidth: 200,
//           background: "#e8e6e2",
//           display: "flex",
//           flexDirection: "column",
//         }}
//       >
//         <div style={{ flex: 1 }}>
//           {navItems.map((item) => (
//             <button
//               key={item.label + item.hasArrow}
//               onClick={() => setActiveNav(item.label)}
//               style={{
//                 display: "flex",
//                 alignItems: "center",
//                 justifyContent: "space-between",
//                 width: "100%",
//                 padding: "10px 16px",
//                 fontSize: 13,
//                 color: activeNav === item.label ? "#111" : "#666",
//                 fontWeight: activeNav === item.label ? 600 : 400,
//                 background: activeNav === item.label ? "#d8d5d0" : "transparent",
//                 border: "none",
//                 borderBottom: "0.5px solid #ccc",
//                 cursor: "pointer",
//                 textAlign: "left",
//               }}
//             >
//               {item.label}
//               {item.hasArrow && <span style={{ fontSize: 12, color: "#999" }}>›</span>}
//             </button>
//           ))}
//         </div>
//         <div style={{ borderTop: "0.5px solid #bbb" }}>
//           {bottomNavItems.map((item) => (
//             <button
//               key={item.label}
//               style={{
//                 display: "flex",
//                 alignItems: "center",
//                 justifyContent: "space-between",
//                 width: "100%",
//                 padding: "10px 16px",
//                 fontSize: 13,
//                 color: "#666",
//                 background: "transparent",
//                 border: "none",
//                 borderBottom: "0.5px solid #ccc",
//                 cursor: "pointer",
//                 textAlign: "left",
//               }}
//             >
//               {item.label}
//               <span style={{ fontSize: 12, color: "#999" }}>›</span>
//             </button>
//           ))}
//         </div>
//       </aside>

//       {/* Main content */}
//       <main
//         style={{
//           flex: 1,
//           background: "linear-gradient(160deg, #4e6f8e 0%, #6b8cad 40%, #8fafc9 100%)",
//           padding: 24,
//           overflowY: "auto",
//         }}
//       >
//         <h1 style={{ fontSize: 28, fontWeight: 700, color: "#fff", marginBottom: 2 }}>
//           Welcome!
//         </h1>
//         <p style={{ fontSize: 13, color: "rgba(255,255,255,0.85)", marginBottom: 20, fontWeight: 500 }}>
//           Today's Summary
//         </p>

//         {/* Summary cards grid */}
//         <div
//           style={{
//             display: "grid",
//             gridTemplateColumns: "1fr 1fr 1fr",
//             gap: 12,
//             marginBottom: 20,
//           }}
//         >
//           {summaryCards.slice(0, 2).map((card) => (
//             <div
//               key={card.label}
//               style={{
//                 background: card.bg,
//                 borderRadius: 14,
//                 padding: "16px 20px",
//                 minHeight: 100,
//                 display: "flex",
//                 flexDirection: "column",
//                 justifyContent: "space-between",
//               }}
//             >
//               <p style={{ fontSize: 13, color: "rgba(255,255,255,0.95)", fontWeight: 500 }}>
//                 {card.label}
//               </p>
//               <p style={{ fontSize: 40, fontWeight: 400, color: "#fff", lineHeight: 1 }}>
//                 {card.value}
//               </p>
//             </div>
//           ))}

//           {/* Chart placeholder */}
//           <div
//             style={{
//               background: "rgba(180,175,210,0.55)",
//               borderRadius: 14,
//               minHeight: 100,
//               display: "flex",
//               alignItems: "flex-end",
//               padding: 12,
//               overflow: "hidden",
//             }}
//           >
//             <MiniChart />
//           </div>

//           {summaryCards.slice(2).map((card) => (
//             <div
//               key={card.label}
//               style={{
//                 background: card.bg,
//                 borderRadius: 14,
//                 padding: "16px 20px",
//                 minHeight: 100,
//                 display: "flex",
//                 flexDirection: "column",
//                 justifyContent: "space-between",
//               }}
//             >
//               <p
//                 style={{
//                   fontSize: 13,
//                   color: "rgba(255,255,255,0.95)",
//                   fontWeight: 500,
//                   lineHeight: 1.3,
//                 }}
//               >
//                 {card.label}
//               </p>
//               <p style={{ fontSize: 40, fontWeight: 400, color: "#fff", lineHeight: 1 }}>
//                 {card.value}
//               </p>
//             </div>
//           ))}
//         </div>

//         {/* Cryo Notification */}
//         <div
//           style={{
//             background: "rgba(255,255,255,0.12)",
//             borderRadius: 14,
//             padding: 16,
//           }}
//         >
//           <p style={{ fontSize: 14, fontWeight: 700, color: "#fff", marginBottom: 14 }}>
//             Expiring Cryo Notification
//           </p>
//           <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
//             {cryoData.map((group) => (
//               <div key={group.label}>
//                 <div
//                   style={{
//                     display: "flex",
//                     alignItems: "center",
//                     gap: 6,
//                     marginBottom: 10,
//                     fontSize: 13,
//                     fontWeight: 600,
//                     color: "#fff",
//                   }}
//                 >
//                   <CryoIcon color={group.color} />
//                   {group.label}
//                 </div>
//                 {group.rows.map((row) => (
//                   <div
//                     key={row.label}
//                     style={{
//                       display: "flex",
//                       alignItems: "center",
//                       justifyContent: "space-between",
//                       background: "rgba(255,255,255,0.92)",
//                       borderRadius: 8,
//                       padding: "6px 10px",
//                       marginBottom: 6,
//                     }}
//                   >
//                     <span style={{ fontSize: 11.5, color: "#444" }}>{row.label}</span>
//                     <span style={{ fontSize: 13, fontWeight: 600, color: "#222" }}>
//                       {row.value}
//                     </span>
//                   </div>
//                 ))}
//               </div>
//             ))}
//           </div>
//         </div>
//       </main>
//     </div>
//   );
// }