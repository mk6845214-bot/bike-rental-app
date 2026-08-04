import React, { useState } from "react";
import { X, Mail, Lock, Sparkles } from "lucide-react";
import { C } from "../theme";

export default function AuthModal({ onClose, onLogin }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    const displayName = name.trim() || email.split("@")[0] || "Rider";
    onLogin(displayName);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div
        onClick={onClose}
        className="absolute inset-0"
        style={{ background: "rgba(7,10,15,0.74)", animation: "fadeIn .25s ease" }}
      />
      <div
        className="relative w-full max-w-md rounded-[28px] border p-6"
        style={{
          background: C.asphalt2,
          border: `1px solid ${C.line}`,
          animation: "popIn .35s cubic-bezier(.2,.9,.3,1.4)",
        }}
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full p-2 transition hover:bg-white/5"
          style={{ color: C.slate }}
        >
          <X size={18} />
        </button>

        <div className="flex items-center gap-2" style={{ color: C.amber }}>
          <Sparkles size={16} />
          <span className="text-xs font-semibold uppercase tracking-[0.24em]">Welcome back</span>
        </div>

        <h3
          className="mt-4 text-xl font-semibold"
          style={{ color: C.cream, fontFamily: "'Space Grotesk', sans-serif" }}
        >
          Sign in to unlock premium rides
        </h3>
        <p className="mt-2 text-sm" style={{ color: C.slate }}>
          Save your favorite stations, streaks, and city routes in one tap.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-3">
          <label className="flex flex-col gap-1 text-xs" style={{ color: C.slate }}>
            Your name
            <input
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Ava"
              className="rounded-xl border px-3 py-2.5 text-sm outline-none"
              style={{ background: C.card, border: `1px solid ${C.line}`, color: C.cream }}
            />
          </label>

          <label className="flex flex-col gap-1 text-xs" style={{ color: C.slate }}>
            Email
            <div className="flex items-center gap-2 rounded-xl border px-3 py-2.5" style={{ background: C.card, border: `1px solid ${C.line}` }}>
              <Mail size={14} color={C.teal} />
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                className="w-full bg-transparent text-sm outline-none"
                style={{ color: C.cream }}
                required
              />
            </div>
          </label>

          <label className="flex flex-col gap-1 text-xs" style={{ color: C.slate }}>
            Password
            <div className="flex items-center gap-2 rounded-xl border px-3 py-2.5" style={{ background: C.card, border: `1px solid ${C.line}` }}>
              <Lock size={14} color={C.teal} />
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="••••••••"
                className="w-full bg-transparent text-sm outline-none"
                style={{ color: C.cream }}
                required
              />
            </div>
          </label>

          <button
            type="submit"
            className="mt-2 rounded-xl py-3 text-sm font-semibold transition hover:brightness-110 active:scale-95"
            style={{ background: C.amber, color: C.asphalt, fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Continue to city rides
          </button>
        </form>
      </div>
    </div>
  );
}
