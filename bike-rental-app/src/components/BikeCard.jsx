import React, { useState } from "react";
import { Star, Gauge, Fuel, Users } from "lucide-react";
import { C } from "../theme";
import VehiclePhoto from "./VehiclePhoto";

export default function BikeCard({ bike, onBook, index }) {
  const [hover, setHover] = useState(false);
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: C.card,
        border: `1px solid ${C.line}`,
        transform: hover ? "translateY(-6px) rotate(-0.6deg)" : "translateY(0) rotate(0deg)",
        boxShadow: hover
          ? `0 24px 40px -18px rgba(255,138,52,0.25)`
          : `0 8px 16px -12px rgba(0,0,0,0.4)`,
        transition: "transform .35s cubic-bezier(.2,.8,.2,1), box-shadow .35s",
        animation: `cardIn .5s ease both`,
        animationDelay: `${index * 60}ms`,
      }}
      className="rounded-2xl overflow-hidden flex flex-col"
    >
      <div className="relative h-40 overflow-hidden">
        <VehiclePhoto bike={bike} hoverScale />
        {bike.tag && (
          <span
            className="absolute top-3 left-3 px-2 py-1 rounded-full text-[10px] font-semibold"
            style={{ background: C.teal, color: C.asphalt, fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {bike.tag}
          </span>
        )}
        <span
          className="absolute top-3 right-3 px-2 py-1 rounded-full text-[10px] flex items-center gap-1"
          style={{ background: "rgba(18,21,27,0.75)", color: C.cream }}
        >
          <Star size={10} fill={C.amber} color={C.amber} /> {bike.rating}
        </span>
      </div>

      <div className="p-4 flex flex-col gap-3 flex-1">
        <div className="flex items-start justify-between">
          <div>
            <h3 style={{ color: C.cream, fontFamily: "'Space Grotesk', sans-serif" }} className="font-semibold text-sm">
              {bike.name}
            </h3>
            <p style={{ color: C.slate, fontFamily: "Inter" }} className="text-xs mt-0.5">
              {bike.type} &middot; {bike.trips} trips
            </p>
          </div>
          <div className="text-right">
            <div style={{ color: C.amber, fontFamily: "'JetBrains Mono', monospace" }} className="text-sm font-bold">
              ₹{bike.price}
            </div>
            <div style={{ color: C.slate, fontFamily: "Inter" }} className="text-[10px]">
              per hour
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 text-center">
          {[
            { icon: Gauge, label: bike.speed },
            { icon: Fuel, label: bike.range },
            { icon: Users, label: `${bike.seats} seats` },
          ].map(({ icon: Icon, label }, i) => (
            <div
              key={i}
              className="flex flex-col items-center gap-1 py-2 rounded-lg"
              style={{ background: C.asphalt2 }}
            >
              <Icon size={13} color={C.teal} />
              <span style={{ color: C.slate, fontFamily: "Inter" }} className="text-[10px]">
                {label}
              </span>
            </div>
          ))}
        </div>

        <button
          onClick={() => onBook(bike)}
          style={{
            background: "transparent",
            border: `1px solid ${C.amber}`,
            color: C.amber,
            fontFamily: "'Space Grotesk', sans-serif",
          }}
          className="mt-1 py-2 rounded-lg text-xs font-semibold hover:bg-white/5 active:scale-95 transition"
        >
          Book this ride
        </button>
      </div>
    </div>
  );
}
