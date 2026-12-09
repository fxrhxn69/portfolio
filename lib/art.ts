import type { ArtRecipe } from "@/components/ui/glass-folder-cards"

/** Blue-family artwork recipes for the project folders. One per project mood. */
export const BLUE_ART: Record<string, ArtRecipe> = {
  cobalt: {
    style: "marble",
    colors: ["#02040a", "#0a1a3a", "#0a3d91", "#0071e3", "#2997ff", "#9fd0ff", "#eaf4ff"],
    scale: 0.7, warp: 3.2, angle: -0.4, gloss: 0.5, veins: 0.4,
  },
  ocean: {
    style: "marble",
    colors: ["#01060c", "#06233a", "#0b4f7a", "#0e7fb8", "#5ac8fa", "#bfe9ff"],
    scale: 0.66, warp: 3.6, angle: 1.2, gloss: 0.55, veins: 0.5,
  },
  midnight: {
    style: "streak",
    colors: ["#04050a", "#0b1430", "#1b2f6b", "#2f5fd0", "#7aa8ff", "#dfe9ff"],
    scale: 0.7, warp: 1.5, angle: -0.6, gloss: 0.2, veins: 0,
  },
  ice: {
    style: "streak",
    colors: ["#0a1f40", "#1d4f9a", "#4f8fd6", "#8fbbe6", "#cfe3f5", "#eef5fb"],
    scale: 0.7, warp: 1.6, angle: 0.35, gloss: 0.25, veins: 0,
  },
  "dusk-blue": {
    style: "marble",
    colors: ["#05040c", "#1a1840", "#3c3a8c", "#5856d6", "#64d2ff", "#e6f6ff"],
    scale: 0.75, warp: 3.4, angle: 0.8, gloss: 0.5, veins: 0.5,
  },
  steel: {
    style: "streak",
    colors: ["#0b0d12", "#1f2733", "#3d4b5f", "#6d8199", "#a9bacb", "#e8eef4"],
    scale: 0.7, warp: 1.4, angle: 0.5, gloss: 0.2, veins: 0,
  },
}

export const artFor = (name: string): ArtRecipe => BLUE_ART[name] ?? BLUE_ART.cobalt
