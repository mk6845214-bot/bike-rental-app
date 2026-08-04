import React from "react";
import { ChevronRight, Compass, ShieldCheck } from "lucide-react";
import { C } from "../theme";
import BikeGlyph from "./BikeGlyph";

export default function Hero({ onExplore }) {
  return (
    <section
      style={{
        position: "relative",
        overflow: "hidden",
        background: `radial-gradient(1200px 500px at 15% -10%, ${C.amberDim}, transparent), ${C.asphalt}`,
        borderBottom: `1px solid ${C.line}`,
      }}
      className="px-6 md:px-12 pt-16 pb-10"
    >
      <div className="max-w-6xl mx-auto relative z-10">
        <div
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full mb-6"
          style={{ background: C.card, border: `1px solid ${C.line}` }}
        >
          <span
            style={{ width: 6, height: 6, borderRadius: 999, background: C.teal }}
            className="animate-pulse"
          />
          <span style={{ color: C.slate, fontFamily: "Inter" }} className="text-xs tracking-wide">
            412 bikes live near you right now
          </span>
        </div>

        <h1
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            color: C.cream,
            lineHeight: 1.02,
            letterSpacing: "-0.02em",
          }}
          className="text-4xl md:text-6xl font-semibold max-w-2xl"
        >
          Ride the city.
          <br />
          <span style={{ color: C.amber }}>Own the moment.</span>
        </h1>

        <p
          style={{ color: C.slate, fontFamily: "Inter", maxWidth: 460 }}
          className="mt-5 text-base md:text-lg"
        >
          Unlock a bike in under a minute. Scooters for the commute, cruisers
          for the weekend, sport bikes for when you mean it.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <button
            onClick={onExplore}
            style={{
              background: C.amber,
              color: C.asphalt,
              fontFamily: "'Space Grotesk', sans-serif",
            }}
            className="px-6 py-3 rounded-xl font-semibold text-sm flex items-center gap-2 hover:brightness-110 active:scale-95 transition"
          >
            <Compass size={16} />
            Explore city rides
            <ChevronRight size={16} />
          </button>
          <div className="flex items-center gap-2" style={{ color: C.slate }}>
            <ShieldCheck size={18} color={C.teal} />
            <span style={{ fontFamily: "Inter" }} className="text-sm">
              Full-cover insurance on every ride
            </span>
          </div>
        </div>
      </div>

      {/* animated road + bike silhouette */}
      <div className="relative mt-14 h-24 md:h-28">
        <div
          className="absolute left-0 right-0"
          style={{
            top: "50%",
            height: 2,
            background: `repeating-linear-gradient(90deg, ${C.line} 0 24px, transparent 24px 44px)`,
            animation: "roadMove 1.1s linear infinite",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: 6,
            animation: "riderMove 7s linear infinite",
          }}
        >
          <BikeGlyph />
        </div>
      </div>
    </section>
  );
}
