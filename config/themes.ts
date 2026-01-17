/**
 * Predefined color themes for the Invoice Generator
 * Uses OKLCH color space for better perceptual uniformity
 */

export interface Theme {
  name: string;
  label: string;
  primary: string;
  primaryForeground: string;
  ring: string;
}

export const THEMES = {
  teal: {
    name: "teal",
    label: "Teal (Default)",
    primary: "oklch(0.618 0.133 180.8)", // #14B8A6
    primaryForeground: "oklch(1 0 0)",
    ring: "oklch(0.708 0 0)",
  },
  blue: {
    name: "blue",
    label: "Blue",
    primary: "oklch(0.565 0.195 252)", // Blue
    primaryForeground: "oklch(1 0 0)",
    ring: "oklch(0.708 0 0)",
  },
  violet: {
    name: "violet",
    label: "Violet",
    primary: "oklch(0.565 0.22 295)", // Violet
    primaryForeground: "oklch(1 0 0)",
    ring: "oklch(0.708 0 0)",
  },
  orange: {
    name: "orange",
    label: "Orange",
    primary: "oklch(0.68 0.19 50)", // Orange
    primaryForeground: "oklch(1 0 0)",
    ring: "oklch(0.708 0 0)",
  },
  rose: {
    name: "rose",
    label: "Rose",
    primary: "oklch(0.62 0.24 15)", // Rose/Pink
    primaryForeground: "oklch(1 0 0)",
    ring: "oklch(0.708 0 0)",
  },
  emerald: {
    name: "emerald",
    label: "Emerald",
    primary: "oklch(0.65 0.18 160)", // Emerald green
    primaryForeground: "oklch(1 0 0)",
    ring: "oklch(0.708 0 0)",
  },
} as const;

export type ThemeName = keyof typeof THEMES | "custom";

export const DEFAULT_THEME: ThemeName = "teal";

// Helper to get theme by name (only for predefined themes, not custom)
export function getTheme(name: Exclude<ThemeName, "custom">): Theme {
  return THEMES[name];
}

// Get all theme names (excluding "custom" which is special)
export function getAllThemeNames(): Array<Exclude<ThemeName, "custom">> {
  return Object.keys(THEMES) as Array<Exclude<ThemeName, "custom">>;
}
