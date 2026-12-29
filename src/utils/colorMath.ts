/**
 * Pigment-aware subtractive color mixing utilities.
 * Uses a Kubelka-Munk-inspired reflectance interpolation so primary pigments
 * mix naturally like paint (Red + Yellow = Orange, Blue + Yellow = Green,
 * Red + Blue = Purple) rather than turning muddy gray like linear RGB averaging.
 */

export interface RGB {
  r: number;
  g: number;
  b: number;
}

export interface HSL {
  h: number;
  s: number;
  l: number;
}

export function clamp(val: number, min = 0, max = 1): number {
  return Math.min(max, Math.max(min, val));
}

export function normalizeHex(hex: string): string {
  const cleaned = hex.trim().replace('#', '');
  if (cleaned.length === 3) {
    return (
      '#' +
      cleaned
        .split('')
        .map((c) => c + c)
        .join('')
        .toUpperCase()
    );
  }
  if (/^[0-9A-Fa-f]{6}$/.test(cleaned)) {
    return '#' + cleaned.toUpperCase();
  }
  return '#DC2626';
}

export function hexToRgb(hex: string): RGB {
  const clean = normalizeHex(hex).slice(1);
  return {
    r: parseInt(clean.slice(0, 2), 16),
    g: parseInt(clean.slice(2, 4), 16),
    b: parseInt(clean.slice(4, 6), 16),
  };
}

export function rgbToHex({ r, g, b }: RGB): string {
  const toHex = (n: number) =>
    Math.round(clamp(n, 0, 255))
      .toString(16)
      .padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
}

export function rgbToHsl({ r, g, b }: RGB): HSL {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case rn:
        h = (gn - bn) / d + (gn < bn ? 6 : 0);
        break;
      case gn:
        h = (bn - rn) / d + 2;
        break;
      case bn:
        h = (rn - gn) / d + 4;
        break;
    }
    h *= 60;
  }

  return {
    h: Math.round(h) % 360,
    s: Math.round(s * 100),
    l: Math.round(l * 100),
  };
}

export function hslToHex({ h, s, l }: HSL): string {
  const sn = clamp(s, 0, 100) / 100;
  const ln = clamp(l, 0, 100) / 100;
  const c = (1 - Math.abs(2 * ln - 1)) * sn;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = ln - c / 2;

  let rn = 0;
  let gn = 0;
  let bn = 0;
  const hue = ((h % 360) + 360) % 360;

  if (hue < 60) {
    rn = c; gn = x; bn = 0;
  } else if (hue < 120) {
    rn = x; gn = c; bn = 0;
  } else if (hue < 180) {
    rn = 0; gn = c; bn = x;
  } else if (hue < 240) {
    rn = 0; gn = x; bn = c;
  } else if (hue < 300) {
    rn = x; gn = 0; bn = c;
  } else {
    rn = c; gn = 0; bn = x;
  }

  return rgbToHex({
    r: (rn + m) * 255,
    g: (gn + m) * 255,
    b: (bn + m) * 255,
  });
}

function srgbToLinear(c: number): number {
  const v = clamp(c / 255, 0.001, 1);
  return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
}

function linearToSrgb(c: number): number {
  const v = clamp(c, 0, 1);
  const out = v <= 0.0031308 ? v * 12.92 : 1.055 * Math.pow(v, 1 / 2.4) - 0.055;
  return out * 255;
}

/**
 * Convert linear reflectance R to Kubelka-Munk K/S absorption-to-scattering ratio.
 * Small epsilon keeps pure black and pure white stable and blendable.
 */
function reflectanceToKS(r: number): number {
  const v = clamp(r, 0.006, 0.996);
  return ((1 - v) * (1 - v)) / (2 * v);
}

function ksToReflectance(ks: number): number {
  const v = Math.max(0.0001, ks);
  return 1 + v - Math.sqrt(v * v + 2 * v);
}

/**
 * Mix two hex colors using a painterly Kubelka-Munk pigment model combined with
 * subtle RYB blue+yellow=green spectral correction.
 * @param hexA first pigment color
 * @param hexB second pigment color
 * @param ratioB proportion of color B in [0, 1] (0 = 100% A, 1 = 100% B)
 */
export function mixPigments(hexA: string, hexB: string, ratioB: number): string {
  const t = clamp(ratioB, 0, 1);
  if (t <= 0.001) return normalizeHex(hexA);
  if (t >= 0.999) return normalizeHex(hexB);

  const a = hexToRgb(hexA);
  const b = hexToRgb(hexB);

  // Convert sRGB to linear reflectance
  const ar = srgbToLinear(a.r);
  const ag = srgbToLinear(a.g);
  const ab = srgbToLinear(a.b);

  const br = srgbToLinear(b.r);
  const bg = srgbToLinear(b.g);
  const bb = srgbToLinear(b.b);

  // Kubelka-Munk K/S interpolation (produces rich subtractive mixes)
  const wA = 1 - t;
  const wB = t;
  const mixedR = ksToReflectance(reflectanceToKS(ar) * wA + reflectanceToKS(br) * wB);
  const mixedG = ksToReflectance(reflectanceToKS(ag) * wA + reflectanceToKS(bg) * wB);
  const mixedB = ksToReflectance(reflectanceToKS(ab) * wA + reflectanceToKS(bb) * wB);

  // Detect authentic blue + yellow pigment pairs so green stays lively & clean
  const hslA = rgbToHsl(a);
  const hslB = rgbToHsl(b);
  const isYellow = (h: HSL) => h.s > 35 && h.l > 30 && h.h >= 40 && h.h <= 72;
  const isBlue = (h: HSL) => h.s > 30 && h.h >= 195 && h.h <= 248;
  const isRed = (h: HSL) => h.s > 35 && (h.h <= 18 || h.h >= 342);

  let finalR = mixedR;
  let finalG = mixedG;
  let finalB = mixedB;

  const mixStrength = Math.sin(t * Math.PI); // peaks at 50/50

  if ((isYellow(hslA) && isBlue(hslB)) || (isBlue(hslA) && isYellow(hslB))) {
    // Blue absorbs red and yellow absorbs blue -> reflected green dominates!
    finalG = clamp(finalG + 0.14 * mixStrength);
    finalR = clamp(finalR - 0.04 * mixStrength);
  } else if ((isRed(hslA) && isYellow(hslB)) || (isYellow(hslA) && isRed(hslB))) {
    // Keep orange luminous like cadmium orange instead of brownish
    finalG = clamp(finalG + 0.055 * mixStrength);
    finalR = clamp(finalR + 0.04 * mixStrength);
  } else if ((isRed(hslA) && isBlue(hslB)) || (isBlue(hslA) && isRed(hslB))) {
    // Gentle boost to keep mixed violet clear and distinct
    finalB = clamp(finalB + 0.03 * mixStrength);
    finalR = clamp(finalR + 0.025 * mixStrength);
  }

  return rgbToHex({
    r: linearToSrgb(finalR),
    g: linearToSrgb(finalG),
    b: linearToSrgb(finalB),
  });
}

/**
 * Simple perceptual luminance for selecting black or white text on a swatch.
 */
export function getContrastText(hex: string): '#111827' | '#FFFFFF' {
  const { r, g, b } = hexToRgb(hex);
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return lum > 0.59 ? '#111827' : '#FFFFFF';
}

/**
 * Plain-English friendly color name based on HSL hue, saturation, and lightness.
 */
export function getColorName(hex: string): string {
  const { h, s, l } = rgbToHsl(hexToRgb(hex));

  if (l >= 93) return 'Soft White';
  if (l <= 13) return 'Deep Black';

  if (s <= 9) {
    if (l >= 78) return 'Light Gray';
    if (l >= 50) return 'Medium Gray';
    if (l >= 30) return 'Charcoal Gray';
    return 'Dark Slate';
  }

  // Earth / warm neutrals
  if (h >= 18 && h <= 46 && s < 48 && l < 62) {
    if (l < 30) return 'Espresso Brown';
    if (l < 45) return 'Warm Umber';
    return 'Soft Taupe';
  }

  const lightnessPrefix =
    l >= 80 ? 'Pastel ' : l >= 66 ? 'Light ' : l <= 28 ? 'Deep ' : l <= 40 ? 'Dark ' : '';
  const mutedPrefix = s < 30 && l > 28 && l < 80 ? 'Muted ' : '';

  let base = 'Color';
  if (h < 12 || h >= 348) base = 'Red';
  else if (h < 26) base = 'Red-Orange';
  else if (h < 42) base = 'Orange';
  else if (h < 54) base = 'Yellow-Orange';
  else if (h < 68) base = 'Yellow';
  else if (h < 90) base = 'Yellow-Green';
  else if (h < 150) base = 'Green';
  else if (h < 176) base = 'Blue-Green';
  else if (h < 200) base = 'Teal';
  else if (h < 235) base = 'Blue';
  else if (h < 262) base = 'Blue-Violet';
  else if (h < 292) base = 'Purple';
  else if (h < 320) base = 'Magenta';
  else base = 'Rose Red';

  // Friendly brown override for dark oranges
  if ((base === 'Orange' || base === 'Red-Orange' || base === 'Yellow-Orange') && l <= 36) {
    return l <= 24 ? 'Dark Brown' : 'Warm Brown';
  }
  if (base === 'Red' && l >= 74) return 'Blush Pink';
  if (base === 'Rose Red' && l >= 72) return 'Rose Pink';

  return `${lightnessPrefix}${mutedPrefix}${base}`.trim();
}

export function getColorTemperature(hex: string): 'Warm' | 'Cool' | 'Neutral' {
  const { h, s } = rgbToHsl(hexToRgb(hex));
  if (s <= 10) return 'Neutral';
  if (h >= 315 || h < 85) return 'Warm';
  if (h >= 145 && h < 300) return 'Cool';
  return 'Neutral';
}

export function generateTints(hex: string, steps = 5): string[] {
  return Array.from({ length: steps }, (_, i) =>
    mixPigments(hex, '#FFFFFF', ((i + 1) / (steps + 0.6)) * 0.92)
  );
}

export function generateShades(hex: string, steps = 5): string[] {
  return Array.from({ length: steps }, (_, i) =>
    mixPigments(hex, '#18181B', ((i + 1) / (steps + 0.8)) * 0.88)
  );
}

export function generateTones(hex: string, steps = 5): string[] {
  return Array.from({ length: steps }, (_, i) =>
    mixPigments(hex, '#7B7E85', ((i + 1) / (steps + 0.6)) * 0.85)
  );
}
