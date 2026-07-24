import React from "react";
import { Search } from "lucide-react";
import { C } from "../theme";
import { TYPES } from "../data/bikes";

export default function FilterBar({ active, setActive, query, setQuery }) {
  return (
    <div
      className="sticky top-0 z-20 px-6 md:px-12 py-4 flex flex-wrap items-center gap-3"
      style={{ background: `${C.asphalt}F2`, backdropFilter: "blur(8px)", borderBottom: `1px solid ${C.line}` }}
    >
      <div
        className="flex items-center gap-2 px-3 py-2 rounded-lg flex-1 min-w-[180px]"
        style={{ background: C.card, border: `1px solid ${C.line}` }}
      >
        <Search size={16} color={C.slate} />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search model or type"
          style={{ color: C.cream, fontFamily: "Inter", background: "transparent" }}
          className="bg-transparent outline-none text-sm w-full placeholder:opacity-50"
        />
      </div>
      <div className="flex items-center gap-2 flex-wrap">
        {TYPES.map(({ key, icon: Icon }) => {
          const isActive = active === key;
          return (
            <button
              key={key}
              onClick={() => setActive(key)}
              style={{
                background: isActive ? C.amber : C.card,
                color: isActive ? C.asphalt : C.slate,
                border: `1px solid ${isActive ? C.amber : C.line}`,
                fontFamily: "'Space Grotesk', sans-serif",
              }}
              className="px-3 py-2 rounded-full text-xs font-semibold flex items-center gap-1.5 transition active:scale-95"
            >
              <Icon size={14} />
              {key}
            </button>
          );
        })}
      </div>
    </div>
  );
}
