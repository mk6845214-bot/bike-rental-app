import React, { useState } from "react";
import { C } from "../theme";
import BikeArt from "./BikeArt";

/* Real vehicle photography, kept alive with motion: a slow continuous
   Ken Burns drift plus a periodic light-sweep, so it's an animated
   picture rather than a static one. Falls back silently to the SVG
   BikeArt if a photo URL ever fails to load. */
export default function VehiclePhoto({ bike, hoverScale = false, tall = false }) {
  const [failed, setFailed] = useState(false);
  const [hover, setHover] = useState(false);

  if (failed) return <BikeArt type={bike.type} tall={tall} />;

  return (
    <div
      className="relative w-full h-full overflow-hidden"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <img
        src={bike.img}
        alt={bike.name}
        onError={() => setFailed(true)}
        loading="lazy"
        className="w-full h-full object-cover"
        style={{
          animation: "kenBurns 9s ease-in-out infinite",
          transform: hoverScale && hover ? "scale(1.1)" : undefined,
          transition: "transform .5s ease",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(115deg, transparent 40%, rgba(255,255,255,0.16) 50%, transparent 60%)",
          animation: "shineSweep 3.6s ease-in-out infinite",
          mixBlendMode: "screen",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{ background: `linear-gradient(180deg, transparent 55%, ${C.asphalt2}CC 100%)` }}
      />
    </div>
  );
}
