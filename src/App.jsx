import React, { useRef, useState } from "react";
import { Bike, Compass, LogIn, MapPin, Sparkles } from "lucide-react";
import { C, FONT_IMPORT, GLOBAL_KEYFRAMES } from "./theme";
import { BIKES } from "./data/bikes";
import Hero from "./components/Hero";
import FilterBar from "./components/FilterBar";
import BikeCard from "./components/BikeCard";
import BookingPanel from "./components/BookingPanel";
import LoginScreen from "./components/LoginScreen";
import LocationSelector from "./components/LocationSelector";

const CITY_META = {
  chennai: { label: "Chennai", area: "Harbor loop" },
  mumbai: { label: "Mumbai", area: "Marine line" },
  bangalore: { label: "Bangalore", area: "Tech park" },
  delhi: { label: "Delhi", area: "Connaught ring" },
};

export default function App() {
  const [active, setActive] = useState("All");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null);
  const [userName, setUserName] = useState("Guest");
  const [selectedCity, setSelectedCity] = useState("chennai");
  const [loggedIn, setLoggedIn] = useState(false);
  const catalogRef = useRef(null);

  const filtered = BIKES.filter((b) => {
    const matchesType = active === "All" || b.type === active;
    const matchesQuery =
      b.name.toLowerCase().includes(query.toLowerCase()) ||
      b.type.toLowerCase().includes(query.toLowerCase());
    return matchesType && matchesQuery;
  });

  const cityMeta = CITY_META[selectedCity];

  if (!loggedIn) {
    return <LoginScreen onLogin={(name) => { setUserName(name); setLoggedIn(true); }} />;
  }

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
        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-2 rounded-full px-3 py-1.5 text-xs" style={{ color: C.slate, background: C.card, border: `1px solid ${C.line}` }}>
            <MapPin size={13} color={C.teal} />
            {cityMeta.label}, {cityMeta.area}
          </div>
          <div className="flex items-center gap-2 rounded-full px-3 py-2 text-xs font-semibold" style={{ background: C.card, color: C.cream, border: `1px solid ${C.line}` }}>
            <Compass size={14} color={C.teal} />
            {userName === "Guest" ? "Welcome rider" : `Hi, ${userName}`}
          </div>
        </div>
      </header>

      <Hero onExplore={() => catalogRef.current?.scrollIntoView({ behavior: "smooth" })} />

      <div ref={catalogRef} className="px-6 md:px-12 pt-6 pb-2">
        <div className="mb-4 flex items-center gap-2 text-sm" style={{ color: C.slate }}>
          <Sparkles size={14} color={C.amber} />
          Advanced mode is live for your city selection and ride preferences.
        </div>
        <LocationSelector selectedCity={selectedCity} onSelectCity={setSelectedCity} />
        <FilterBar active={active} setActive={setActive} query={query} setQuery={setQuery} />
      </div>

      <main className="px-6 md:px-12 py-8">
        <div className="flex items-baseline justify-between mb-5">
          <h2 style={{ color: C.cream, fontFamily: "'Space Grotesk', sans-serif" }} className="text-lg font-semibold">
            {active === "All" ? "All bikes" : active} near {cityMeta.label}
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
        Kickstand — premium city rides with animated checkout and flexible pickup spots.
      </footer>

      {selected && <BookingPanel bike={selected} city={selectedCity} onClose={() => setSelected(null)} />}
    </div>
  );
}
