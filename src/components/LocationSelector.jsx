import React from "react";
import { MapPin, Sparkles } from "lucide-react";
import { C } from "../theme";

const locations = [
  { id: "chennai", name: "Chennai", vibe: "Harbor breeze", accent: C.amber },
  { id: "mumbai", name: "Mumbai", vibe: "Fast lanes", accent: C.teal },
  { id: "bangalore", name: "Bangalore", vibe: "Cool tech loops", accent: "#8DA6FF" },
  { id: "delhi", name: "Delhi", vibe: "Grand avenues", accent: "#FF7E7E" },
];

export default function LocationSelector({ selectedCity, onSelectCity }) {
  return (
    <section className="mb-6 rounded-[24px] border p-4 md:p-5" style={{ background: C.card, border: `1px solid ${C.line}` }}>
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-[11px] uppercase tracking-[0.24em]" style={{ color: C.slate }}>
            Advanced mode
          </p>
          <h3 className="mt-1 text-base font-semibold" style={{ color: C.cream, fontFamily: "'Space Grotesk', sans-serif" }}>
            Choose your city vibe
          </h3>
        </div>
        <div className="flex items-center gap-2 rounded-full px-3 py-1.5 text-xs" style={{ background: C.asphalt2, color: C.teal }}>
          <Sparkles size={13} />
          Live availability
        </div>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {locations.map((location) => {
          const active = selectedCity === location.id;
          return (
            <button
              key={location.id}
              onClick={() => onSelectCity(location.id)}
              className="rounded-2xl border p-3 text-left transition duration-200 hover:-translate-y-1"
              style={{
                background: active ? `${location.accent}14` : C.asphalt2,
                border: active ? `1px solid ${location.accent}` : `1px solid ${C.line}`,
                boxShadow: active ? `0 12px 24px -14px ${location.accent}` : "none",
                transform: active ? "translateY(-2px)" : "none",
              }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <MapPin size={14} color={location.accent} />
                  <span style={{ color: C.cream, fontFamily: "'Space Grotesk', sans-serif" }} className="font-semibold">
                    {location.name}
                  </span>
                </div>
                <span className="rounded-full px-2 py-1 text-[10px]" style={{ background: "rgba(255,255,255,0.08)", color: C.slate }}>
                  {active ? "Selected" : "Tap"}
                </span>
              </div>
              <p className="mt-2 text-sm" style={{ color: C.slate }}>
                {location.vibe}
              </p>
            </button>
          );
        })}
      </div>
    </section>
  );
}
