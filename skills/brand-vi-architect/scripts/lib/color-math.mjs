/**
 * Brand VI Architect — Zero-Dependency Color Math & WCAG 2.2 Contrast Engine
 * Provides deterministic hex/RGB/HSL conversion, relative luminance,
 * WCAG contrast grading, perceptual color distance, and custom brand ramp derivation.
 */

export function normalizeHex(input) {
  if (typeof input !== 'string') return null;
  const raw = input.trim().replace(/^#/, '');
  if (/^[0-9a-fA-F]{3}$/.test(raw)) {
    return '#' + raw.split('').map(c => c + c).join('').toUpperCase();
  }
  if (/^[0-9a-fA-F]{6}$/.test(raw)) {
    return '#' + raw.toUpperCase();
  }
  return null;
}

export function hexToRgb(hex) {
  const norm = normalizeHex(hex);
  if (!norm) return null;
  return {
    r: parseInt(norm.slice(1, 3), 16),
    g: parseInt(norm.slice(3, 5), 16),
    b: parseInt(norm.slice(5, 7), 16)
  };
}

export function rgbToHex({ r, g, b }) {
  const clamp = v => Math.max(0, Math.min(255, Math.round(v)));
  return (
    '#' +
    [clamp(r), clamp(g), clamp(b)]
      .map(v => v.toString(16).padStart(2, '0'))
      .join('')
      .toUpperCase()
  );
}

export function parseColor(input, backdropHex = '#FFFFFF') {
  if (typeof input !== 'string') return null;
  const trimmed = input.trim();
  const hex = normalizeHex(trimmed);
  if (hex) return hexToRgb(hex);

  const rgbaMatch = trimmed.match(
    /^rgba?\(\s*([\d.]+)\s*[,\s]\s*([\d.]+)\s*[,\s]\s*([\d.]+)(?:\s*[,/]\s*([\d.]+%?))?\s*\)$/i
  );
  if (!rgbaMatch) return null;

  const r = Number(rgbaMatch[1]);
  const g = Number(rgbaMatch[2]);
  const b = Number(rgbaMatch[3]);
  let a = 1;
  if (rgbaMatch[4] !== undefined) {
    a = rgbaMatch[4].endsWith('%')
      ? parseFloat(rgbaMatch[4]) / 100
      : parseFloat(rgbaMatch[4]);
  }
  if (a >= 0.999) return { r, g, b };

  const bg = hexToRgb(backdropHex) || { r: 255, g: 255, b: 255 };
  return {
    r: Math.round(r * a + bg.r * (1 - a)),
    g: Math.round(g * a + bg.g * (1 - a)),
    b: Math.round(b * a + bg.b * (1 - a))
  };
}

export function rgbToHsl({ r, g, b }) {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const d = max - min;
  const l = (max + min) / 2;
  let h = 0;
  let s = 0;

  if (d !== 0) {
    s = d / (1 - Math.abs(2 * l - 1));
    if (max === rn) h = ((gn - bn) / d) % 6;
    else if (max === gn) h = (bn - rn) / d + 2;
    else h = (rn - gn) / d + 4;
    h = Math.round(h * 60);
    if (h < 0) h += 360;
  }

  return { h, s: s * 100, l: l * 100 };
}

export function hslToRgb({ h, s, l }) {
  const sn = Math.max(0, Math.min(100, s)) / 100;
  const ln = Math.max(0, Math.min(100, l)) / 100;
  const c = (1 - Math.abs(2 * ln - 1)) * sn;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = ln - c / 2;
  let r1 = 0, g1 = 0, b1 = 0;

  const hh = ((h % 360) + 360) % 360;
  if (hh < 60) { r1 = c; g1 = x; }
  else if (hh < 120) { r1 = x; g1 = c; }
  else if (hh < 180) { g1 = c; b1 = x; }
  else if (hh < 240) { g1 = x; b1 = c; }
  else if (hh < 300) { r1 = x; b1 = c; }
  else { r1 = c; b1 = x; }

  return {
    r: Math.round((r1 + m) * 255),
    g: Math.round((g1 + m) * 255),
    b: Math.round((b1 + m) * 255)
  };
}

export function relativeLuminance(rgb) {
  const chan = v => {
    const s = v / 255;
    return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * chan(rgb.r) + 0.7152 * chan(rgb.g) + 0.0722 * chan(rgb.b);
}

export function contrastRatio(fg, bg) {
  const c1 = typeof fg === 'string' ? parseColor(fg) : fg;
  const c2 = typeof bg === 'string' ? parseColor(bg) : bg;
  if (!c1 || !c2) return null;
  const l1 = relativeLuminance(c1);
  const l2 = relativeLuminance(c2);
  const hi = Math.max(l1, l2);
  const lo = Math.min(l1, l2);
  return Number(((hi + 0.05) / (lo + 0.05)).toFixed(2));
}

export function wcagGrade(ratio, largeText = false) {
  if (ratio == null) return 'INVALID';
  if (largeText) {
    if (ratio >= 4.5) return 'AAA';
    if (ratio >= 3.0) return 'AA';
    return 'FAIL';
  }
  if (ratio >= 7.0) return 'AAA';
  if (ratio >= 4.5) return 'AA';
  if (ratio >= 3.0) return 'AA-Large';
  return 'FAIL';
}

/**
 * Redmean perceptual color distance (0 = identical, ~765 = black vs white).
 * Used by extract-site-dna.mjs to detect near-duplicate color clutter.
 */
export function perceptualDistance(hex1, hex2) {
  const a = hexToRgb(hex1);
  const b = hexToRgb(hex2);
  if (!a || !b) return Infinity;
  const rMean = (a.r + b.r) / 2;
  const dr = a.r - b.r;
  const dg = a.g - b.g;
  const db = a.b - b.b;
  return Math.sqrt(
    (2 + rMean / 256) * dr * dr +
    4 * dg * dg +
    (2 + (255 - rMean) / 256) * db * db
  );
}

/**
 * Adjusts lightness of a base color until it reaches target WCAG contrast against backdrop.
 */
export function tuneLightnessForContrast(hex, backdropHex, minRatio = 4.5, preferLighter = false) {
  const rgb = hexToRgb(hex);
  if (!rgb) return hex;
  if ((contrastRatio(hex, backdropHex) || 0) >= minRatio) return normalizeHex(hex);

  const hsl = rgbToHsl(rgb);
  const step = preferLighter ? 2 : -2;
  let l = hsl.l;
  let best = normalizeHex(hex);
  let bestRatio = contrastRatio(best, backdropHex) || 0;

  for (let i = 0; i < 50; i++) {
    l = Math.max(4, Math.min(96, l + step));
    const candidate = rgbToHex(hslToRgb({ h: hsl.h, s: Math.min(hsl.s, 72), l }));
    const ratio = contrastRatio(candidate, backdropHex) || 0;
    if (ratio > bestRatio) {
      best = candidate;
      bestRatio = ratio;
    }
    if (ratio >= minRatio) return candidate;
  }
  return best;
}

/**
 * Derives a complete, WCAG-verified Light + Dark palette ramp from any custom Brand Hex.
 */
export function deriveBrandRamp(rawHex) {
  const brand = normalizeHex(rawHex) || '#3D473C';
  const hsl = rgbToHsl(hexToRgb(brand));
  const softS = Math.min(hsl.s, 28);
  const neutralS = Math.min(hsl.s, 10);

  const bg = '#FFFFFF';
  const surface = rgbToHex(hslToRgb({ h: hsl.h, s: neutralS, l: 97 }));
  const surface2 = rgbToHex(hslToRgb({ h: hsl.h, s: neutralS, l: 92 }));
  const dark = rgbToHex(hslToRgb({ h: hsl.h, s: Math.min(hsl.s, 24), l: 11 }));
  const floor = rgbToHex(hslToRgb({ h: hsl.h, s: Math.min(hsl.s, 24), l: 7 }));
  const ink = rgbToHex(hslToRgb({ h: hsl.h, s: Math.min(hsl.s, 18), l: 10 }));
  const inkBody = rgbToHex(hslToRgb({ h: hsl.h, s: Math.min(hsl.s, 12), l: 25 }));
  const inkMuted = rgbToHex(hslToRgb({ h: hsl.h, s: Math.min(hsl.s, 10), l: 42 }));
  const line = rgbToHex(hslToRgb({ h: hsl.h, s: neutralS, l: 86 }));
  const lineStrong = rgbToHex(hslToRgb({ h: hsl.h, s: neutralS, l: 62 }));

  const hoverL = hsl.l > 22 ? Math.max(8, hsl.l - 9) : Math.min(40, hsl.l + 10);
  const brandHover = rgbToHex(hslToRgb({ h: hsl.h, s: hsl.s, l: hoverL }));
  const brandSoft = tuneLightnessForContrast(
    rgbToHex(hslToRgb({ h: hsl.h, s: Math.max(softS, 16), l: 80 })),
    dark,
    7.0,
    true
  );

  const whiteOnBrand = contrastRatio('#FFFFFF', brand) || 0;
  const darkOnBrand = contrastRatio('#111111', brand) || 0;
  const brandFg = whiteOnBrand >= darkOnBrand ? '#FFFFFF' : '#111111';

  const brandTextLight = tuneLightnessForContrast(brand, bg, 4.5, false);

  // Dark mode ramp tuned for crisp contrast
  const darkBg = rgbToHex(hslToRgb({ h: hsl.h, s: Math.min(hsl.s, 16), l: 10 }));
  const darkSurface = rgbToHex(hslToRgb({ h: hsl.h, s: Math.min(hsl.s, 14), l: 14 }));
  const darkSurface2 = rgbToHex(hslToRgb({ h: hsl.h, s: Math.min(hsl.s, 14), l: 20 }));
  const darkInk = rgbToHex(hslToRgb({ h: hsl.h, s: Math.min(hsl.s, 8), l: 95 }));
  const darkInkBody = rgbToHex(hslToRgb({ h: hsl.h, s: Math.min(hsl.s, 8), l: 80 }));
  const darkInkMuted = rgbToHex(hslToRgb({ h: hsl.h, s: Math.min(hsl.s, 8), l: 63 }));
  const darkBrand = tuneLightnessForContrast(
    rgbToHex(hslToRgb({ h: hsl.h, s: Math.min(Math.max(hsl.s, 22), 68), l: 66 })),
    darkBg,
    5.2,
    true
  );
  const darkBrandHover = tuneLightnessForContrast(
    rgbToHex(hslToRgb({ h: hsl.h, s: Math.min(Math.max(hsl.s, 22), 68), l: 74 })),
    darkBg,
    6.5,
    true
  );
  const darkBrandFg = (contrastRatio('#111111', darkBrand) || 0) >= (contrastRatio('#FFFFFF', darkBrand) || 0)
    ? '#111111'
    : '#FFFFFF';

  return {
    light: {
      bg,
      surface,
      surface2,
      dark,
      floor,
      brand,
      brandHover,
      brandSoft,
      brandFg,
      brandText: brandTextLight,
      ink,
      inkBody,
      inkMuted,
      line,
      lineStrong,
      lineDark: 'rgba(255,255,255,0.16)'
    },
    dark: {
      bg: darkBg,
      surface: darkSurface,
      surface2: darkSurface2,
      dark: floor,
      floor: '#080A08',
      brand: darkBrand,
      brandHover: darkBrandHover,
      brandSoft,
      brandFg: darkBrandFg,
      brandText: darkBrand,
      ink: darkInk,
      inkBody: darkInkBody,
      inkMuted: darkInkMuted,
      line: 'rgba(255,255,255,0.13)',
      lineStrong: 'rgba(255,255,255,0.32)',
      lineDark: 'rgba(255,255,255,0.18)'
    },
    metrics: {
      brandOnWhite: contrastRatio(brand, '#FFFFFF'),
      brandOnWhiteGrade: wcagGrade(contrastRatio(brand, '#FFFFFF')),
      fgOnBrand: contrastRatio(brandFg, brand),
      fgOnBrandGrade: wcagGrade(contrastRatio(brandFg, brand)),
      inkOnBg: contrastRatio(ink, bg),
      inkOnBgGrade: wcagGrade(contrastRatio(ink, bg)),
      darkInkOnBg: contrastRatio(darkInk, darkBg),
      darkInkOnBgGrade: wcagGrade(contrastRatio(darkInk, darkBg))
    }
  };
}
