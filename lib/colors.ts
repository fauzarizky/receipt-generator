/**
 * Color utility functions for theme customization
 */

/**
 * Converts a hex color to HSL format compatible with ShadCN/Tailwind CSS variables
 * @param hex - Hex color string (e.g., "#ffffff" or "#fff")
 * @returns HSL string in space-separated format (e.g., "0 0% 100%")
 */
export function hexToHSL(hex: string): string {
  // Remove # if present
  hex = hex.replace(/^#/, "");

  // Expand shorthand form (e.g. "03F") to full form (e.g. "0033FF")
  if (hex.length === 3) {
    hex = hex
      .split("")
      .map((char) => char + char)
      .join("");
  }

  // Parse hex to RGB
  const r = parseInt(hex.substring(0, 2), 16) / 255;
  const g = parseInt(hex.substring(2, 4), 16) / 255;
  const b = parseInt(hex.substring(4, 6), 16) / 255;

  // Find min and max RGB values
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const delta = max - min;

  // Calculate lightness
  let l = (max + min) / 2;

  // Calculate saturation
  let s = 0;
  if (delta !== 0) {
    s = l > 0.5 ? delta / (2 - max - min) : delta / (max + min);
  }

  // Calculate hue
  let h = 0;
  if (delta !== 0) {
    if (max === r) {
      h = ((g - b) / delta + (g < b ? 6 : 0)) / 6;
    } else if (max === g) {
      h = ((b - r) / delta + 2) / 6;
    } else {
      h = ((r - g) / delta + 4) / 6;
    }
  }

  // Convert to degrees and percentages
  const hDeg = Math.round(h * 360);
  const sPercent = Math.round(s * 100);
  const lPercent = Math.round(l * 100);

  // Return in ShadCN/Tailwind format (space-separated, no hsl() wrapper)
  return `${hDeg} ${sPercent}% ${lPercent}%`;
}

/**
 * Converts a hex color to OKLCH format for CSS variables
 * This is a simplified conversion that approximates OKLCH from RGB
 * @param hex - Hex color string (e.g., "#ffffff" or "#fff")
 * @returns OKLCH string (e.g., "oklch(0.5 0.1 180)")
 */
export function hexToOKLCH(hex: string): string {
  // Remove # if present
  hex = hex.replace(/^#/, "");

  // Expand shorthand form (e.g. "03F") to full form (e.g. "0033FF")
  if (hex.length === 3) {
    hex = hex
      .split("")
      .map((char) => char + char)
      .join("");
  }

  // Parse hex to RGB (0-255)
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);

  // Convert RGB to linear RGB
  const toLinear = (c: number) => {
    const val = c / 255;
    return val <= 0.04045 ? val / 12.92 : Math.pow((val + 0.055) / 1.055, 2.4);
  };

  const rLinear = toLinear(r);
  const gLinear = toLinear(g);
  const bLinear = toLinear(b);

  // Calculate approximate lightness (simplified)
  const lightness = 0.2126 * rLinear + 0.7152 * gLinear + 0.0722 * bLinear;
  const L = lightness > 0.008856 ? Math.pow(lightness, 1 / 3) : (903.3 * lightness + 16) / 116;

  // Calculate chroma (simplified approximation)
  const max = Math.max(rLinear, gLinear, bLinear);
  const min = Math.min(rLinear, gLinear, bLinear);
  const chroma = (max - min) * 0.3; // Approximate chroma scaling

  // Calculate hue
  const delta = max - min;
  let hue = 0;
  if (delta !== 0) {
    if (max === rLinear) {
      hue = ((gLinear - bLinear) / delta + (gLinear < bLinear ? 6 : 0)) * 60;
    } else if (max === gLinear) {
      hue = ((bLinear - rLinear) / delta + 2) * 60;
    } else {
      hue = ((rLinear - gLinear) / delta + 4) * 60;
    }
  }

  // Format as OKLCH
  return `oklch(${L.toFixed(3)} ${chroma.toFixed(3)} ${Math.round(hue)})`;
}

/**
 * Converts HSL string to hex color
 * @param hsl - HSL string in format "0 0% 100%"
 * @returns Hex color string (e.g., "#ffffff")
 */
export function hslToHex(hsl: string): string {
  const [h, s, l] = hsl.split(" ").map((val) => {
    const num = parseFloat(val);
    return val.includes("%") ? num / 100 : num;
  });

  const hue = h / 360;

  const a = s * Math.min(l, 1 - l);
  const f = (n: number) => {
    const k = (n + hue * 12) % 12;
    return l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
  };

  const r = Math.round(f(0) * 255);
  const g = Math.round(f(8) * 255);
  const b = Math.round(f(4) * 255);

  return `#${[r, g, b].map((x) => x.toString(16).padStart(2, "0")).join("")}`;
}

/**
 * Convert OKLCH to approximate hex (simplified conversion)
 * Note: This is a rough approximation as OKLCH is a different color space
 */
export function oklchToHex(oklch: string): string {
  // Extract values from oklch(L C H) format
  const match = oklch.match(/oklch\(([\d.]+)\s+([\d.]+)\s+([\d.]+)\)/);
  if (!match) return "#808080"; // Default gray

  const [, l, c, h] = match.map(Number);

  // This is a simplified conversion - for accurate conversion, use a library
  // For now, we'll convert to approximate RGB based on lightness
  const lightness = l * 100;
  const hue = h;

  // Rough approximation to HSL
  const hslString = `${hue} ${c * 100}% ${lightness}%`;
  return hslToHex(hslString);
}
