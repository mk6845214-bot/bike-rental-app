import React from "react";
import { C } from "../theme";

export default function BikeGlyph() {
  return (
    <svg width="86" height="46" viewBox="0 0 86 46" fill="none">
      <circle cx="18" cy="34" r="10" stroke={C.amber} strokeWidth="3" />
      <circle cx="66" cy="34" r="10" stroke={C.amber} strokeWidth="3" />
      <path
        d="M18 34 L34 16 H50 L66 34 M34 16 L40 34 M50 16 L44 8 H36"
        stroke={C.cream}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="36" cy="8" r="3" fill={C.teal} />
    </svg>
  );
}
