import React, { useMemo, useState } from "react";
import { X, MapPin, Clock, Check } from "lucide-react";
import { C } from "../theme";
import { useOdometer } from "../hooks/useOdometer";
import VehiclePhoto from "./VehiclePhoto";

export default function BookingPanel({ bike, onClose }) {
  const [hours, setHours] = useState(4);
  const [step, setStep] = useState("form"); // form | confirmed
  const total = useMemo(() => Math.round(bike.price * hours * 0.98), [bike, hours]);
  const animatedTotal = useOdometer(total, 400);

  return (
    <div className="fixed inset-0 z-50 flex justify-end" style={{ fontFamily: "Inter" }}>
      <div
        onClick={onClose}
        className="absolute inset-0"
        style={{
          background: "rgba(10,12,16,0.6)",
          animation: "fadeIn .25s ease",
        }}
      />
      <div
        className="relative w-full max-w-md h-full overflow-y-auto"
        style={{
          background: C.asphalt2,
          borderLeft: `1px solid ${C.line}`,
          animation: "slideIn .35s cubic-bezier(.2,.8,.2,1)",
        }}
      >
        <div className="flex items-center justify-between p-5" style={{ borderBottom: `1px solid ${C.line}` }}>
          <h3 style={{ color: C.cream, fontFamily: "'Space Grotesk', sans-serif" }} className="font-semibold">
            {step === "form" ? "Confirm your ride" : "Booking confirmed"}
          </h3>
          <button onClick={onClose} style={{ color: C.slate }}>
            <X size={20} />
          </button>
        </div>

        {step === "form" ? (
          <div className="p-5 flex flex-col gap-6">
            <div className="flex gap-3 items-center">
              <div className="w-20 h-16 rounded-lg overflow-hidden shrink-0">
                <VehiclePhoto bike={bike} tall />
              </div>
              <div>
                <div style={{ color: C.cream, fontFamily: "'Space Grotesk', sans-serif" }} className="font-semibold text-sm">
                  {bike.name}
                </div>
                <div style={{ color: C.slate }} className="text-xs flex items-center gap-1 mt-1">
                  <MapPin size={12} /> Pickup: Nearest station, 0.4 km
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <label className="flex flex-col gap-1 text-xs" style={{ color: C.slate }}>
                Pickup date
                <input
                  type="date"
                  defaultValue={new Date().toISOString().slice(0, 10)}
                  style={{ background: C.card, border: `1px solid ${C.line}`, color: C.cream }}
                  className="px-3 py-2 rounded-lg outline-none"
                />
              </label>
              <label className="flex flex-col gap-1 text-xs" style={{ color: C.slate }}>
                Pickup time
                <input
                  type="time"
                  defaultValue="10:00"
                  style={{ background: C.card, border: `1px solid ${C.line}`, color: C.cream }}
                  className="px-3 py-2 rounded-lg outline-none"
                />
              </label>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs mb-2" style={{ color: C.slate }}>
                <span className="flex items-center gap-1">
                  <Clock size={13} /> Duration
                </span>
                <span style={{ color: C.cream, fontFamily: "'JetBrains Mono', monospace" }}>
                  {hours} {hours === 1 ? "hour" : "hours"}
                </span>
              </div>
              <input
                type="range"
                min={1}
                max={72}
                value={hours}
                onChange={(e) => setHours(Number(e.target.value))}
                style={{ accentColor: C.amber, width: "100%" }}
              />
              <div className="flex justify-between text-[10px] mt-1" style={{ color: C.slate }}>
                <span>1h</span>
                <span>72h</span>
              </div>
            </div>

            <div
              className="rounded-xl p-4 flex flex-col gap-2"
              style={{ background: C.card, border: `1px solid ${C.line}` }}
            >
              <div className="flex justify-between text-xs" style={{ color: C.slate }}>
                <span>Rate</span>
                <span>₹{bike.price}/hr &times; {hours}h</span>
              </div>
              <div className="flex justify-between text-xs" style={{ color: C.slate }}>
                <span>Member discount</span>
                <span style={{ color: C.teal }}>-2%</span>
              </div>
              <div
                className="flex justify-between items-baseline pt-2 mt-1"
                style={{ borderTop: `1px dashed ${C.line}` }}
              >
                <span style={{ color: C.cream, fontFamily: "'Space Grotesk', sans-serif" }} className="text-sm">
                  Total
                </span>
                <span
                  style={{ color: C.amber, fontFamily: "'JetBrains Mono', monospace" }}
                  className="text-2xl font-bold tabular-nums"
                >
                  ₹{Math.round(animatedTotal)}
                </span>
              </div>
            </div>

            <button
              onClick={() => setStep("confirmed")}
              style={{ background: C.amber, color: C.asphalt, fontFamily: "'Space Grotesk', sans-serif" }}
              className="py-3 rounded-xl font-semibold text-sm active:scale-95 transition hover:brightness-110"
            >
              Confirm booking — ₹{Math.round(total)}
            </button>
          </div>
        ) : (
          <div className="p-8 flex flex-col items-center text-center gap-4">
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center"
              style={{
                background: C.amberDim,
                animation: "popIn .4s cubic-bezier(.2,.9,.3,1.4)",
              }}
            >
              <Check size={36} color={C.teal} style={{ animation: "checkIn .5s ease .1s both" }} />
            </div>
            <h4 style={{ color: C.cream, fontFamily: "'Space Grotesk', sans-serif" }} className="text-lg font-semibold">
              You're all set!
            </h4>
            <p style={{ color: C.slate }} className="text-sm max-w-xs">
              {bike.name} is reserved for {hours} {hours === 1 ? "hour" : "hours"}. Your unlock
              code will be texted 10 minutes before pickup.
            </p>
            <div
              className="w-full rounded-xl p-4 text-left flex flex-col gap-2 mt-2"
              style={{ background: C.card, border: `1px solid ${C.line}` }}
            >
              <div className="flex justify-between text-xs" style={{ color: C.slate }}>
                <span>Booking ID</span>
                <span style={{ color: C.cream, fontFamily: "'JetBrains Mono', monospace" }}>
                  #{bike.id.toUpperCase()}{hours}{new Date().getMinutes()}
                </span>
              </div>
              <div className="flex justify-between text-xs" style={{ color: C.slate }}>
                <span>Total paid</span>
                <span style={{ color: C.amber, fontFamily: "'JetBrains Mono', monospace" }}>
                  ₹{Math.round(total)}
                </span>
              </div>
            </div>
            <button
              onClick={onClose}
              style={{ border: `1px solid ${C.line}`, color: C.cream, fontFamily: "'Space Grotesk', sans-serif" }}
              className="w-full py-3 rounded-xl text-sm mt-2 hover:bg-white/5 transition"
            >
              Back to bikes
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
