// Theme palettes, named after the seasons of the year in India. CSS tokens
// (--background, --ink-*, --ice-*) are redefined in globals.css via
// [data-season="..."] selectors so every piece of UI styled with those
// variables re-themes automatically. The extras below are consumed by React
// components via `useSeason()` because they live in canvases where CSS
// variables don't easily reach.
export type SeasonId = "monsoon" | "summer" | "winter" | "diwali";

// How the background particles move for each theme.
export type ParticleMotion = "rain" | "drift" | "snow" | "sparks";

export type SeasonPalette = {
  id: SeasonId;
  label: string;
  // Accent colour for the theme picker button and glowing keycaps.
  accent: string;
  // Base plastic colour of the 3D keyboard body.
  keyboardBase: string;
  // Colour of the background particles.
  particle: string;
  // Soft halo colour drawn around larger particles.
  particleHalo: string;
  motion: ParticleMotion;
};

export const SEASONS: SeasonPalette[] = [
  {
    id: "monsoon",
    label: "Monsoon",
    accent: "#4fb7aa",
    keyboardBase: "#2f988c",
    particle: "rgba(196, 236, 240, 0.55)",
    particleHalo: "rgba(120, 200, 200, 0.15)",
    motion: "rain",
  },
  {
    id: "summer",
    label: "Summer",
    accent: "#f59e2a",
    keyboardBase: "#e08a1e",
    particle: "rgba(255, 214, 150, 0.6)",
    particleHalo: "rgba(255, 170, 80, 0.2)",
    motion: "drift",
  },
  {
    id: "winter",
    label: "Winter",
    accent: "#8088e6",
    keyboardBase: "#6670dc",
    particle: "rgba(232, 234, 255, 0.75)",
    particleHalo: "rgba(160, 168, 240, 0.18)",
    motion: "snow",
  },
  {
    id: "diwali",
    label: "Diwali",
    accent: "#f4ad2f",
    keyboardBase: "#c8326b",
    particle: "rgba(255, 210, 120, 0.9)",
    particleHalo: "rgba(255, 150, 60, 0.3)",
    motion: "sparks",
  },
];

export const DEFAULT_SEASON: SeasonId = "winter";

export function getPalette(id: SeasonId): SeasonPalette {
  return (
    SEASONS.find((s) => s.id === id) ??
    SEASONS.find((s) => s.id === DEFAULT_SEASON) ??
    SEASONS[0]
  );
}
