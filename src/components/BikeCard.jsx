import React, { useState } from "react";
import { Star, Gauge, Fuel, Users, MapPin } from "lucide-react";
import { C } from "../theme";
import VehiclePhoto from "./VehiclePhoto";

export default function BikeCard({ bike, onBook, index, pickupStation }) {
  const [hover, setHover] = useState(false);
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: "linear-gradient(180deg, #141d29 0%, #161f2d 100%)",
        border: `1px solid ${C.line}`,
        transform: hover ? "translateY(-8px)" : "translateY(0)",
        boxShadow: hover
          ? `0 30px 60px -28px rgba(255,138,52,0.35)`
          : `0 12px 24px -16px rgba(0,0,0,0.35)`,
        transition: "all .35s cubic-bezier(.22,.8,.42,1)",
        animation: `cardIn .45s ease both`,
        animationDelay: `${index * 60}ms`,
      }}
      className="rounded-[28px] overflow-hidden flex flex-col"
    >
      <div className="relative h-52 overflow-hidden">
        <VehiclePhoto bike={bike} hoverScale />
        {bike.tag && (
          <span
            className="absolute top-4 left-4 px-3 py-1.5 rounded-full text-[11px] font-semibold"

            style={{ background: C.teal, color: C.asphalt, fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {bike.tag}
          </span>
        )}
        <div className="absolute top-4 right-4 rounded-2xl px-3 py-1.5 text-[11px] font-semibold flex items-center gap-1"
          style={{ background: "rgba(15,23,34,0.9)", color: C.cream }}>
          <Star size={10} fill={C.amber} color={C.amber} /> {bike.rating}
        </div>
      </div>

      <div className="p-5 flex flex-col gap-4 flex-1">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 style={{ color: C.cream, fontFamily: "'Space Grotesk', sans-serif" }} className="font-semibold text-base">
              {bike.name}
            </h3>
            <p style={{ color: C.slate, fontFamily: "Inter" }} className="text-[11px] mt-1 uppercase tracking-[0.18em]">
              {bike.type} · {bike.trips} trips
            </p>
            {pickupStation && (
              <p className="flex items-center gap-1 text-[11px] mt-2" style={{ color: C.slate, fontFamily: "Inter" }}>
                <MapPin size={12} /> {pickupStation}
              </p>
            )}
          </div>
          <div className="text-right">
            <div style={{ color: C.amber, fontFamily: "'JetBrains Mono', monospace" }} className="text-xl font-bold">
              ₹{bike.price}
            </div>
            <div style={{ color: C.slate, fontFamily: "Inter" }} className="text-[11px]">
              / hour
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 text-center">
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
            background: C.amber,
            color: C.asphalt,
            fontFamily: "'Space Grotesk', sans-serif",
          }}
          className="mt-1 py-3 rounded-2xl text-sm font-semibold hover:brightness-110 active:scale-95 transition"
        >
          Book now
        </button>
      </div>
    </div>
  );
}
