# Kickstand — Bike Rental App

## Project structure

```
src/
  theme.js                 design tokens + global keyframes
  data/bikes.js             bike catalog + type filters
  hooks/useOdometer.js       animated number counter (used for price)
  components/
    BikeArt.jsx              animated SVG fallback illustration
    BikeGlyph.jsx             small hero glyph
    VehiclePhoto.jsx          real photo w/ motion + fallback
    Hero.jsx                  landing hero section
    FilterBar.jsx             search + type filter pills
    BikeCard.jsx               catalog card
    BookingPanel.jsx          slide-over booking flow
  App.jsx                    wires everything together
  main.jsx                   React entry point
  index.css                  Tailwind directives
```

## Setup

```bash
npm install
npm run dev
```

Open the local URL Vite prints (usually http://localhost:5173).
