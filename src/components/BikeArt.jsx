import React from "react";
import { C, ART_PALETTE } from "../theme";

/* Fully self-contained animated bike illustration — no network image
   dependency, so it always renders, and it's animated by construction:
   wheels spin continuously, the headlight pulses, sport bikes trail
   speed lines, electric bikes pulse a bolt. */
export default function BikeArt({ type = "Cruiser", tall = false }) {
  const p = ART_PALETTE[type] || ART_PALETTE.Cruiser;
  return (
    <div
      className="w-full h-full flex items-center justify-center"
      style={{
        background: `radial-gradient(120px 70px at 50% 65%, ${p.glow}, transparent), linear-gradient(135deg, ${C.asphalt2}, ${C.card})`,
      }}
    >
      <svg
        width={tall ? 88 : "72%"}
        height={tall ? 56 : "62%"}
        viewBox="0 0 160 100"
        fill="none"
      >
        <ellipse cx="80" cy="90" rx="52" ry="5" fill={p.accent} opacity="0.18" />

        {type === "Sports" && (
          <g opacity="0.55">
            <line x1="0" y1="48" x2="22" y2="48" stroke={p.accent} strokeWidth="2" style={{ animation: "speedLine .55s linear infinite" }} />
            <line x1="0" y1="57" x2="16" y2="57" stroke={p.accent} strokeWidth="2" style={{ animation: "speedLine .55s linear infinite .12s" }} />
            <line x1="0" y1="66" x2="20" y2="66" stroke={p.accent} strokeWidth="2" style={{ animation: "speedLine .55s linear infinite .22s" }} />
          </g>
        )}

        {/* rear wheel */}
        <g style={{ transformOrigin: "34px 74px", animation: `wheelSpin ${p.spin} linear infinite` }}>
          <circle cx="34" cy="74" r="16" stroke={p.accent} strokeWidth="3" />
          <path d="M34 59 V89 M19 74 H49 M23.4 63.4 L44.6 84.6 M44.6 63.4 L23.4 84.6" stroke={p.accent} strokeWidth="1.3" opacity="0.55" />
        </g>

        {/* body */}
        <path
          d="M34 74 L62 42 H98 L126 74 M62 42 L72 74 M98 42 L88 27 H68"
          stroke={C.cream}
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {type === "Cruiser" && (
          <path d="M62 60 H90" stroke={p.accent} strokeWidth="2" opacity="0.5" strokeLinecap="round" />
        )}

        {/* front wheel */}
        <g style={{ transformOrigin: "126px 74px", animation: `wheelSpin ${p.spin} linear infinite` }}>
          <circle cx="126" cy="74" r="16" stroke={p.accent} strokeWidth="3" />
          <path d="M126 59 V89 M111 74 H141 M115.4 63.4 L136.6 84.6 M136.6 63.4 L115.4 84.6" stroke={p.accent} strokeWidth="1.3" opacity="0.55" />
        </g>

        {/* headlight */}
        <circle cx="68" cy="27" r="4.2" fill={p.accent} style={{ animation: "glowPulse 1.7s ease-in-out infinite" }} />

        {type === "Electric" && (
          <path
            d="M92 46 L82 62 H92 L82 78"
            stroke={p.accent}
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ animation: "boltPulse 1.3s ease-in-out infinite" }}
          />
        )}
      </svg>
    </div>
  );
}
