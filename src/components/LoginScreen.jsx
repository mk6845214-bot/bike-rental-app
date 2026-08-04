import React, { useState } from "react";
import { ArrowRight, Bike, KeyRound, Lock, Mail, MapPin, ShieldCheck, Sparkles } from "lucide-react";
import { C } from "../theme";

export default function LoginScreen({ onLogin }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!email || !password) return;

    setLoading(true);
    window.setTimeout(() => {
      const displayName = name.trim() || email.split("@")[0] || "Rider";
      onLogin(displayName);
      setLoading(false);
    }, 400);
  };

  return (
    <div
      className="min-h-screen w-full px-4 py-6 md:px-8 lg:px-10"
      style={{
        background: "radial-gradient(circle at top left, rgba(255,138,52,0.24), transparent 34%), linear-gradient(135deg, #12151b 0%, #1b1f27 100%)",
        fontFamily: "Inter",
      }}
    >
      <div className="mx-auto flex min-h-[calc(100vh-3rem)] max-w-6xl flex-col overflow-hidden rounded-[32px] border" style={{ border: `1px solid ${C.line}`, background: `${C.asphalt2}f2` }}>
        <div className="grid flex-1 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="relative overflow-hidden p-8 md:p-10 lg:p-12">
            <div className="absolute inset-0" style={{ background: `linear-gradient(120deg, ${C.amber}16, transparent 50%, ${C.teal}16)` }} />
            <div className="relative z-10 flex h-full flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs uppercase tracking-[0.24em]" style={{ border: `1px solid ${C.line}`, background: C.card, color: C.slate }}>
                  <Sparkles size={13} color={C.amber} />
                  Premium city mobility
                </div>

                <div className="mt-8 flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl" style={{ background: C.amber }}>
                    <Bike size={22} color={C.asphalt} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.24em]" style={{ color: C.teal }}>Kickstand</p>
                    <p className="text-sm" style={{ color: C.slate }}>The smoothest way to ride through your city</p>
                  </div>
                </div>

                <h1 className="mt-8 max-w-xl text-4xl font-semibold leading-tight md:text-5xl" style={{ color: C.cream, fontFamily: "'Space Grotesk', sans-serif" }}>
                  Sign in and unlock your next ride in seconds.
                </h1>

                <p className="mt-4 max-w-lg text-sm leading-7 md:text-base" style={{ color: C.slate }}>
                  Begin with a secure login, then explore bike options, live pickup spots, and dynamic city routes designed for a premium experience.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                {[
                  { icon: ShieldCheck, label: "Insurance covered" },
                  { icon: MapPin, label: "Live pickup spots" },
                  { icon: KeyRound, label: "Fast unlock" },
                ].map(({ icon: Icon, label }) => (
                  <div key={label} className="flex items-center gap-2 rounded-full border px-3 py-2 text-sm" style={{ border: `1px solid ${C.line}`, background: C.card, color: C.slate }}>
                    <Icon size={14} color={C.amber} />
                    {label}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="p-8 md:p-10 lg:p-12" style={{ background: `${C.asphalt}e6` }}>
            <div className="mx-auto flex h-full max-w-md flex-col justify-center">
              <div className="flex items-center gap-2 text-sm" style={{ color: C.slate }}>
                <Sparkles size={14} color={C.teal} />
                Welcome back, rider
              </div>
              <h2 className="mt-3 text-2xl font-semibold" style={{ color: C.cream, fontFamily: "'Space Grotesk', sans-serif" }}>
                Enter your account
              </h2>
              <p className="mt-2 text-sm" style={{ color: C.slate }}>
                Use your details to continue into the app.
              </p>

              <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4">
                <label className="flex flex-col gap-1 text-xs" style={{ color: C.slate }}>
                  Name
                  <div className="flex items-center gap-2 rounded-2xl border px-3 py-3" style={{ background: C.card, border: `1px solid ${C.line}` }}>
                    <Bike size={14} color={C.amber} />
                    <input
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      placeholder="Ava"
                      className="w-full bg-transparent text-sm outline-none"
                      style={{ color: C.cream }}
                    />
                  </div>
                </label>

                <label className="flex flex-col gap-1 text-xs" style={{ color: C.slate }}>
                  Email
                  <div className="flex items-center gap-2 rounded-2xl border px-3 py-3" style={{ background: C.card, border: `1px solid ${C.line}` }}>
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
                  <div className="flex items-center gap-2 rounded-2xl border px-3 py-3" style={{ background: C.card, border: `1px solid ${C.line}` }}>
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
                  disabled={loading}
                  className="mt-2 flex items-center justify-center gap-2 rounded-2xl py-3 text-sm font-semibold transition hover:brightness-110 active:scale-95"
                  style={{ background: C.amber, color: C.asphalt, fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {loading ? "Opening your dashboard..." : "Continue to app"}
                  <ArrowRight size={16} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
