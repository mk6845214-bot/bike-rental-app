import React, { useRef, useState } from "react";
import { Bike, MapPin } from "lucide-react";
import { C, FONT_IMPORT, GLOBAL_KEYFRAMES } from "./theme";
import { BIKES } from "./data/bikes";
import Hero from "./components/Hero";
import FilterBar from "./components/FilterBar";
import BikeCard from "./components/BikeCard";
import BookingPanel from "./components/BookingPanel";

export default function App() {
  const [active, setActive] = useState("All");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null);
  const catalogRef = useRef(null);

  const filtered = BIKES.filter((b) => {
    const matchesType = active === "All" || b.type === active;
    const matchesQuery =
      b.name.toLowerCase().includes(query.toLowerCase()) ||
      b.type.toLowerCase().includes(query.toLowerCase());
    return matchesType && matchesQuery;
  });

  return (
    <div style={{ background: C.asphalt, minHeight: "100vh" }}>
      <style>{FONT_IMPORT}</style>
      <style>{GLOBAL_KEYFRAMES}</style>

      <header className="px-6 md:px-12 py-5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: C.amber }}
          >
            <Bike size={18} color={C.asphalt} />
          </div>
          <span style={{ color: C.cream, fontFamily: "'Space Grotesk', sans-serif" }} className="font-semibold">
            Kickstand
          </span>
        </div>
        <div className="flex items-center gap-1 text-xs" style={{ color: C.slate }}>
          <MapPin size={13} /> Chennai, TN
        </div>
      </header>

      <Hero onExplore={() => catalogRef.current?.scrollIntoView({ behavior: "smooth" })} />

      <div ref={catalogRef}>
        <FilterBar active={active} setActive={setActive} query={query} setQuery={setQuery} />
      </div>

      <main className="px-6 md:px-12 py-8">
        <div className="flex items-baseline justify-between mb-5">
          <h2 style={{ color: C.cream, fontFamily: "'Space Grotesk', sans-serif" }} className="text-lg font-semibold">
            {active === "All" ? "All bikes" : active} nearby
          </h2>
          <span style={{ color: C.slate, fontFamily: "Inter" }} className="text-xs">
            {filtered.length} available
          </span>
        </div>

        {filtered.length === 0 ? (
          <div
            className="rounded-2xl p-10 text-center"
            style={{ background: C.card, border: `1px solid ${C.line}`, color: C.slate }}
          >
            No bikes match that search. Try a different model or type.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filtered.map((bike, i) => (
              <BikeCard key={bike.id} bike={bike} index={i} onBook={setSelected} />
            ))}
          </div>
        )}
      </main>

      <footer
        className="px-6 md:px-12 py-8 text-center text-xs"
        style={{ color: C.slate, borderTop: `1px solid ${C.line}`, fontFamily: "Inter" }}
      >
        Kickstand — demo bike rental experience. Prices shown per hour.
      </footer>

      {selected && <BookingPanel bike={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
