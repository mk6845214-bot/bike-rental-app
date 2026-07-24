// Design tokens — Midnight Asphalt + Headlight Amber + Volt Teal.
// Kept out of Tailwind's arbitrary-value syntax on purpose; applied
// via inline style / CSS variables in each component instead.
export const C = {
  asphalt: "#12151B",
  asphalt2: "#1B1F27",
  card: "#20242E",
  line: "#2E3340",
  amber: "#FF8A34",
  amberDim: "#3A2A1C",
  teal: "#2FE0C4",
  cream: "#F4F1EA",
  slate: "#8B93A3",
  danger: "#FF5C5C",
};

export const FONT_IMPORT = `
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@500;700&display=swap');
`;

export const ART_PALETTE = {
  Scooter: { accent: C.teal, glow: "rgba(47,224,196,0.22)", spin: "3.2s" },
  Cruiser: { accent: C.amber, glow: "rgba(255,138,52,0.22)", spin: "5s" },
  Sports: { accent: C.danger, glow: "rgba(255,92,92,0.22)", spin: "1.3s" },
  Electric: { accent: C.teal, glow: "rgba(47,224,196,0.3)", spin: "2s" },
};

// Every keyframe animation used anywhere in the app, mounted once
// at the top level (see App.jsx) so components don't redeclare them.
export const GLOBAL_KEYFRAMES = `
  @keyframes wheelSpin { to { transform: rotate(360deg); } }
  @keyframes glowPulse {
    0%, 100% { opacity: 0.6; r: 4.2; }
    50% { opacity: 1; r: 5.4; }
  }
  @keyframes boltPulse {
    0%, 100% { opacity: 0.55; }
    50% { opacity: 1; }
  }
  @keyframes speedLine {
    from { transform: translateX(0); opacity: 0.7; }
    to { transform: translateX(-26px); opacity: 0; }
  }
  @keyframes kenBurns {
    0% { transform: scale(1) translate(0, 0); }
    50% { transform: scale(1.07) translate(-1%, -1%); }
    100% { transform: scale(1) translate(0, 0); }
  }
  @keyframes shineSweep {
    0% { transform: translateX(-60%); }
    100% { transform: translateX(60%); }
  }
  @keyframes roadMove {
    from { background-position-x: 0; }
    to { background-position-x: -44px; }
  }
  @keyframes riderMove {
    0% { transform: translateX(-10vw); }
    100% { transform: translateX(110vw); }
  }
  @keyframes cardIn {
    from { opacity: 0; transform: translateY(14px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }
  @keyframes slideIn { from { transform: translateX(100%) } to { transform: translateX(0) } }
  @keyframes popIn { from { transform: scale(0.4); opacity: 0 } to { transform: scale(1); opacity: 1 } }
  @keyframes checkIn { from { stroke-dashoffset: 24; opacity: 0 } to { stroke-dashoffset: 0; opacity: 1 } }
`;
