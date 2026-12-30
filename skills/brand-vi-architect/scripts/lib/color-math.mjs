/**
 * Brand VI Architect v8.0 — Zero-Dependency OKLCH, APCA & WCAG 2.2 Color Engine
 *
 * Provides:
 *   - Hex / RGB / HSL / OKLab / OKLCH exact conversions with smooth sRGB gamut mapping
 *   - WCAG 2.2 relative luminance & contrast ratio + APCA (Lc) perceptual contrast
 *   - Contrast-target-first OKLCH solver (Adobe Leonardo paradigm) for Light & Dark modes
 *   - Deterministic non-colliding brand palette generator (--avoid sibling isolation)
 *   - Brand-tinted neutrals, dual-accent harmonies & harmonized semantic status tokens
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

/* ==================== OKLAB & OKLCH (Bjorn Ottosson exact matrices) ==================== */

function srgbToLinear(c8) {
  const v = c8 / 255;
  return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
}

function linearToSrgb(lin) {
  const v = lin <= 0.0031308 ? 12.92 * lin : 1.055 * Math.pow(Math.max(0, lin), 1 / 2.4) - 0.055;
  return Math.max(0, Math.min(255, Math.round(v * 255)));
}

export function rgbToOklab({ r, g, b }) {
  const lr = srgbToLinear(r);
  const lg = srgbToLinear(g);
  const lb = srgbToLinear(b);

  const l = Math.cbrt(0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb);
  const m = Math.cbrt(0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb);
  const s = Math.cbrt(0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb);

  return {
    L: 0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s,
    a: 1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s,
    b: 0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s
  };
}

function oklabToLinearRgb({ L, a, b }) {
  const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = L - 0.0894841775 * a - 1.2914855480 * b;

  const l = l_ * l_ * l_;
  const m = m_ * m_ * m_;
  const s = s_ * s_ * s_;

  return {
    r: +4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    g: -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    b: -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
  };
}

function isInLinearSrgbGamut({ r, g, b }) {
  const eps = 1e-4;
  return r >= -eps && r <= 1 + eps && g >= -eps && g <= 1 + eps && b >= -eps && b <= 1 + eps;
}

export function rgbToOklch(rgb) {
  const { L, a, b } = rgbToOklab(rgb);
  const C = Math.sqrt(a * a + b * b);
  let h = (Math.atan2(b, a) * 180) / Math.PI;
  if (h < 0) h += 360;
  return { L, C, h: C < 1e-5 ? 0 : h };
}

export function hexToOklch(hex) {
  const rgb = hexToRgb(hex);
  return rgb ? rgbToOklch(rgb) : null;
}

/**
 * Converts OKLCH to sRGB with smooth binary-search chroma gamut mapping
 * so out-of-gamut colors preserve exact lightness & hue without ugly channel clipping.
 */
export function oklchToRgb({ L, C, h }) {
  const clampedL = Math.max(0, Math.min(1, L));
  const clampedC = Math.max(0, C);
  const rad = (((h % 360) + 360) % 360) * (Math.PI / 180);
  const cosH = Math.cos(rad);
  const sinH = Math.sin(rad);

  const direct = oklabToLinearRgb({ L: clampedL, a: clampedC * cosH, b: clampedC * sinH });
  if (isInLinearSrgbGamut(direct)) {
    return { r: linearToSrgb(direct.r), g: linearToSrgb(direct.g), b: linearToSrgb(direct.b) };
  }

  let lo = 0;
  let hi = clampedC;
  for (let i = 0; i < 16; i++) {
    const mid = (lo + hi) / 2;
    const probe = oklabToLinearRgb({ L: clampedL, a: mid * cosH, b: mid * sinH });
    if (isInLinearSrgbGamut(probe)) lo = mid;
    else hi = mid;
  }
  const mapped = oklabToLinearRgb({ L: clampedL, a: lo * cosH, b: lo * sinH });
  return { r: linearToSrgb(mapped.r), g: linearToSrgb(mapped.g), b: linearToSrgb(mapped.b) };
}

export function oklchToHex(lch) {
  return rgbToHex(oklchToRgb(lch));
}

export function formatOklch(hex) {
  const lch = hexToOklch(hex);
  if (!lch) return 'oklch(0.5 0 0)';
  return `oklch(${(lch.L * 100).toFixed(1)}% ${lch.C.toFixed(3)} ${Math.round(lch.h)})`;
}

/**
 * Euclidean distance in perceptual OKLab space (0 = identical, ~0.04 = subtle, >=0.15 = distinct).
 */
export function oklabDeltaE(hex1, hex2) {
  const c1 = hexToRgb(hex1);
  const c2 = hexToRgb(hex2);
  if (!c1 || !c2) return Infinity;
  const a = rgbToOklab(c1);
  const b = rgbToOklab(c2);
  return Math.sqrt((a.L - b.L) ** 2 + (a.a - b.a) ** 2 + (a.b - b.b) ** 2);
}

/* ==================== WCAG 2.2 & APCA (Lc) CONTRAST ==================== */

export function relativeLuminance(rgb) {
  return 0.2126 * srgbToLinear(rgb.r) + 0.7152 * srgbToLinear(rgb.g) + 0.0722 * srgbToLinear(rgb.b);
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
 * APCA-W3 0.0.98G-4g perceptual lightness contrast (Lc).
 * Positive = dark text on light background; negative = light text on dark background.
 * |Lc| >= 75 body text, >= 60 readable UI / bold text, >= 45 large headings.
 */
export function apcaContrast(fg, bg) {
  const txt = typeof fg === 'string' ? parseColor(fg) : fg;
  const bak = typeof bg === 'string' ? parseColor(bg) : bg;
  if (!txt || !bak) return 0;

  const yFromRgb = c =>
    0.2126729 * Math.pow(c.r / 255, 2.4) +
    0.7151522 * Math.pow(c.g / 255, 2.4) +
    0.0721750 * Math.pow(c.b / 255, 2.4);

  let Ytxt = yFromRgb(txt);
  let Ybg = yFromRgb(bak);

  // Soft clamp near black
  const blkThrs = 0.022;
  const blkClmp = 1.414;
  if (Ytxt < blkThrs) Ytxt += Math.pow(blkThrs - Ytxt, blkClmp);
  if (Ybg < blkThrs) Ybg += Math.pow(blkThrs - Ybg, blkClmp);
  if (Math.abs(Ybg - Ytxt) < 0.0005) return 0;

  let sapc;
  if (Ybg > Ytxt) {
    sapc = (Math.pow(Ybg, 0.56) - Math.pow(Ytxt, 0.57)) * 1.14;
    return Number((sapc < 0.1 ? 0 : (sapc - 0.027) * 100).toFixed(1));
  }
  sapc = (Math.pow(Ybg, 0.65) - Math.pow(Ytxt, 0.62)) * 1.14;
  return Number((sapc > -0.1 ? 0 : (sapc + 0.027) * 100).toFixed(1));
}

export function apcaGrade(lc) {
  const abs = Math.abs(lc || 0);
  if (abs >= 75) return `Lc ${Math.round(abs)} (Body)`;
  if (abs >= 60) return `Lc ${Math.round(abs)} (UI)`;
  if (abs >= 45) return `Lc ${Math.round(abs)} (Large)`;
  return `Lc ${Math.round(abs)} (Low)`;
}

/**
 * Redmean perceptual color distance (0 = identical, ~765 = black vs white).
 * Preserved for extract-site-dna.mjs near-duplicate clustering compatibility.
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
 * Contrast-target-first solver in OKLCH space (Adobe Leonardo paradigm).
 * Preserves perceptual hue and chromatic character while finding exact lightness L
 * that achieves `minRatio` against `backdropHex`.
 */
export function solveOklchForContrast(inputHexOrLch, backdropHex, minRatio = 4.5, preferLighter = false, hueShift = 0) {
  const baseLch = typeof inputHexOrLch === 'string' ? hexToOklch(inputHexOrLch) : inputHexOrLch;
  if (!baseLch) return typeof inputHexOrLch === 'string' ? inputHexOrLch : '#3D473C';

  const startHex = oklchToHex(baseLch);
  if ((contrastRatio(startHex, backdropHex) || 0) >= minRatio) {
    return startHex;
  }

  const targetH = ((baseLch.h + hueShift) % 360 + 360) % 360;
  let lo = preferLighter ? baseLch.L : 0.04;
  let hi = preferLighter ? 0.98 : baseLch.L;
  let bestHex = startHex;
  let bestRatio = contrastRatio(startHex, backdropHex) || 0;

  // Binary search closest L to baseLch.L that satisfies minRatio
  for (let i = 0; i < 18; i++) {
    const mid = (lo + hi) / 2;
    const cand = oklchToHex({ L: mid, C: baseLch.C, h: targetH });
    const r = contrastRatio(cand, backdropHex) || 0;
    if (r >= minRatio) {
      bestHex = cand;
      bestRatio = r;
      if (preferLighter) hi = mid;
      else lo = mid;
    } else {
      if (preferLighter) lo = mid;
      else hi = mid;
    }
  }

  if (bestRatio >= minRatio) return bestHex;

  // Fallback: extreme endpoint in requested direction
  const extreme = oklchToHex({ L: preferLighter ? 0.97 : 0.06, C: Math.min(baseLch.C, 0.08), h: targetH });
  return (contrastRatio(extreme, backdropHex) || 0) > bestRatio ? extreme : bestHex;
}

/**
 * Backward-compatible alias backed by OKLCH contrast solver.
 */
export function tuneLightnessForContrast(hex, backdropHex, minRatio = 4.5, preferLighter = false) {
  return solveOklchForContrast(hex, backdropHex, minRatio, preferLighter, 0);
}

/**
 * Derives a harmonized semantic status set (Success / Warn / Error / Info)
 * whose hues subtly harmonize with the brand hue and pass WCAG 2.2 AA in Light & Dark.
 */
export function deriveHarmonizedSemantics(brandHue = 145, surfaceBgLight = '#FFFFFF', surfaceBgDark = '#121511') {
  const pull = (targetH, weight = 0.08) => {
    let diff = ((brandHue - targetH + 540) % 360) - 180;
    return ((targetH + diff * weight) % 360 + 360) % 360;
  };
  const hOk = pull(152, 0.08);
  const hWarn = pull(68, 0.06);
  const hErr = pull(24, 0.06);
  const hInfo = pull(242, 0.08);

  const mkLight = (h, cText) => {
    const bg = oklchToHex({ L: 0.968, C: 0.015, h });
    const text = solveOklchForContrast({ L: 0.36, C: cText, h }, bg, 5.4, false);
    const line = oklchToHex({ L: 0.80, C: 0.055, h });
    return { text, bg, line };
  };
  const mkDark = (h, cText) => {
    const bg = oklchToHex({ L: 0.20, C: 0.030, h });
    const text = solveOklchForContrast({ L: 0.82, C: cText, h }, bg, 6.2, true);
    const line = oklchToHex({ L: 0.38, C: 0.060, h });
    return { text, bg, line };
  };

  const lOk = mkLight(hOk, 0.095);
  const lWarn = mkLight(hWarn, 0.095);
  const lErr = mkLight(hErr, 0.145);
  const lInfo = mkLight(hInfo, 0.095);

  const dOk = mkDark(hOk, 0.105);
  const dWarn = mkDark(hWarn, 0.105);
  const dErr = mkDark(hErr, 0.110);
  const dInfo = mkDark(hInfo, 0.095);

  return {
    light: {
      okText: lOk.text, okBg: lOk.bg, okLine: lOk.line,
      warnText: lWarn.text, warnBg: lWarn.bg, warnLine: lWarn.line,
      errText: lErr.text, errBg: lErr.bg, errLine: lErr.line,
      infoText: lInfo.text, infoBg: lInfo.bg, infoLine: lInfo.line
    },
    dark: {
      okText: dOk.text, okBg: dOk.bg, okLine: dOk.line,
      warnText: dWarn.text, warnBg: dWarn.bg, warnLine: dWarn.line,
      errText: dErr.text, errBg: dErr.bg, errLine: dErr.line,
      infoText: dInfo.text, infoBg: dInfo.bg, infoLine: dInfo.line
    }
  };
}

/**
 * Derives a complete, WCAG 2.2 + APCA verified Light & Dark palette ramp in OKLCH
 * from any custom Brand Hex, with optional paper temperature, harmony, chroma restraint,
 * and secondary/eye seal accent (眼).
 */
export function deriveBrandRamp(rawHex, options = {}) {
  const brandInput = normalizeHex(rawHex) || '#3D473C';
  const baseLch = hexToOklch(brandInput);
  const chromaScale = Number.isFinite(options.chromaScale) ? Math.max(0.25, Math.min(1.4, options.chromaScale)) : 1;
  const surfaceTemp = options.surfaceTemp || 'neutral'; // 'xuan' | 'warm' | 'neutral' | 'cool' | 'tinted'
  const harmony = options.harmony || 'mono'; // 'mono' | 'analogous' | 'complementary' | 'split' | 'shanshui'

  const effectiveBrandLch = {
    L: baseLch.L,
    C: Math.min(0.22, baseLch.C * chromaScale),
    h: baseLch.h
  };
  const brand = chromaScale === 1 ? brandInput : oklchToHex(effectiveBrandLch);
  const bLch = hexToOklch(brand);

  // Determine paper / neutral hue & tint
  let neutralH = bLch.h;
  let bg = '#FFFFFF';
  let surfaceL = 0.968;
  let surfaceC = Math.min(0.012, bLch.C * 0.14);

  if (surfaceTemp === 'xuan') {
    neutralH = 78;
    bg = '#FAF7F0'; // 宣纸白
    surfaceL = 0.942;
    surfaceC = 0.014;
  } else if (surfaceTemp === 'warm') {
    neutralH = 70;
    bg = '#FDFBF7';
    surfaceL = 0.954;
    surfaceC = 0.013;
  } else if (surfaceTemp === 'cool') {
    neutralH = 225;
    bg = '#F9FBFD';
    surfaceL = 0.962;
    surfaceC = 0.010;
  } else if (surfaceTemp === 'tinted') {
    neutralH = bLch.h;
    bg = oklchToHex({ L: 0.988, C: Math.min(0.008, bLch.C * 0.09), h: neutralH });
    surfaceL = 0.958;
    surfaceC = Math.min(0.016, bLch.C * 0.18);
  }

  const surface = oklchToHex({ L: surfaceL, C: surfaceC, h: neutralH });
  const surface2 = oklchToHex({ L: surfaceL - 0.044, C: surfaceC * 1.25, h: neutralH });

  // Natural hue shift on dark anchors (-6° towards cooler ink shadow)
  const darkH = (neutralH + 354) % 360;
  const dark = oklchToHex({ L: 0.205, C: Math.min(0.028, bLch.C * 0.28 + 0.006), h: darkH });
  const floor = oklchToHex({ L: 0.145, C: Math.min(0.022, bLch.C * 0.22 + 0.005), h: darkH });

  const ink = solveOklchForContrast({ L: 0.20, C: Math.min(0.022, bLch.C * 0.2), h: darkH }, bg, 12.5, false);
  const inkBody = solveOklchForContrast({ L: 0.36, C: Math.min(0.018, bLch.C * 0.16), h: darkH }, bg, 7.2, false);
  const inkMuted = solveOklchForContrast({ L: 0.50, C: Math.min(0.016, bLch.C * 0.14), h: neutralH }, bg, 4.7, false);

  const line = oklchToHex({ L: 0.89, C: surfaceC * 1.1, h: neutralH });
  const lineStrong = oklchToHex({ L: 0.68, C: surfaceC * 1.35, h: neutralH });

  // Hover shifts slightly darker (+4° warmth) or lighter if brand is near black
  const brandHover = bLch.L > 0.30
    ? oklchToHex({ L: Math.max(0.14, bLch.L - 0.08), C: bLch.C * 1.04, h: (bLch.h + 4) % 360 })
    : oklchToHex({ L: Math.min(0.46, bLch.L + 0.10), C: Math.max(bLch.C, 0.05), h: (bLch.h + 6) % 360 });

  const brandSoft = solveOklchForContrast(
    { L: 0.84, C: Math.min(0.09, Math.max(bLch.C * 0.55, 0.03)), h: (bLch.h + 356) % 360 },
    dark,
    7.0,
    true
  );

  // Choose on-brand foreground with highest WCAG contrast (>= 4.5 guaranteed if possible)
  const whiteOnBrand = contrastRatio('#FFFFFF', brand) || 0;
  const darkOnBrand = contrastRatio('#141514', brand) || 0;
  const brandFg = whiteOnBrand >= darkOnBrand ? '#FFFFFF' : '#141514';

  // Ensure text-on-canvas brand color always meets AA (4.5:1)
  const brandTextLight = solveOklchForContrast(brand, bg, 4.6, false);

  // Secondary / Eye Seal Accent (眼) via harmony or explicit override
  let eyeLight;
  const customEye = normalizeHex(options.eyeHex || options.secondaryHex || '');
  if (customEye) {
    eyeLight = solveOklchForContrast(customEye, bg, 4.5, false);
  } else if (harmony === 'shanshui') {
    // Classic Vermilion Seal Accent (朱砂印眼)
    eyeLight = solveOklchForContrast('#B83227', bg, 4.8, false);
  } else if (harmony === 'complementary') {
    eyeLight = solveOklchForContrast({ L: 0.48, C: Math.max(0.11, Math.min(0.16, bLch.C + 0.04)), h: (bLch.h + 180) % 360 }, bg, 4.6, false);
  } else if (harmony === 'split') {
    eyeLight = solveOklchForContrast({ L: 0.48, C: Math.max(0.11, Math.min(0.16, bLch.C + 0.03)), h: (bLch.h + 150) % 360 }, bg, 4.6, false);
  } else if (harmony === 'analogous') {
    eyeLight = solveOklchForContrast({ L: 0.46, C: Math.max(0.09, Math.min(0.15, bLch.C + 0.02)), h: (bLch.h + 32) % 360 }, bg, 4.6, false);
  } else {
    eyeLight = brandHover;
  }

  // Dark Mode — "深底做场" (grounded pine-soot / deep-ink canvas, NOT naive color inversion)
  const darkBg = oklchToHex({ L: 0.165, C: Math.min(0.020, bLch.C * 0.22 + 0.004), h: darkH });
  const darkSurface = oklchToHex({ L: 0.215, C: Math.min(0.022, bLch.C * 0.22 + 0.004), h: darkH });
  const darkSurface2 = oklchToHex({ L: 0.275, C: Math.min(0.024, bLch.C * 0.22 + 0.005), h: darkH });
  const darkInk = solveOklchForContrast({ L: 0.945, C: 0.008, h: neutralH }, darkBg, 13.0, true);
  const darkInkBody = solveOklchForContrast({ L: 0.835, C: 0.010, h: neutralH }, darkBg, 8.2, true);
  const darkInkMuted = solveOklchForContrast({ L: 0.690, C: 0.012, h: neutralH }, darkBg, 4.8, true);

  const darkBrand = solveOklchForContrast(
    { L: 0.78, C: Math.min(0.115, Math.max(bLch.C * 0.85, 0.04)), h: (bLch.h + 356) % 360 },
    darkBg,
    5.8,
    true
  );
  const darkBrandHover = solveOklchForContrast(
    { L: 0.85, C: Math.min(0.110, Math.max(bLch.C * 0.80, 0.04)), h: (bLch.h + 354) % 360 },
    darkBg,
    7.2,
    true
  );
  const darkBrandFg =
    (contrastRatio('#141514', darkBrand) || 0) >= (contrastRatio('#FFFFFF', darkBrand) || 0)
      ? '#141514'
      : '#FFFFFF';

  const eyeLch = hexToOklch(eyeLight);
  const eyeDark = solveOklchForContrast(
    { L: 0.74, C: Math.min(0.14, Math.max(eyeLch.C * 0.9, 0.07)), h: eyeLch.h },
    darkBg,
    5.2,
    true
  );

  const semantic = deriveHarmonizedSemantics(bLch.h, bg, darkBg);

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
      eye: eyeLight,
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
      floor: '#090A09',
      brand: darkBrand,
      brandHover: darkBrandHover,
      brandSoft,
      brandFg: darkBrandFg,
      brandText: darkBrand,
      eye: eyeDark,
      ink: darkInk,
      inkBody: darkInkBody,
      inkMuted: darkInkMuted,
      line: 'rgba(255,255,255,0.13)',
      lineStrong: 'rgba(255,255,255,0.32)',
      lineDark: 'rgba(255,255,255,0.18)'
    },
    semantic,
    oklch: {
      brand: formatOklch(brand),
      eye: formatOklch(eyeLight),
      bg: formatOklch(bg),
      darkBg: formatOklch(darkBg)
    },
    metrics: {
      brandOnWhite: contrastRatio(brand, bg),
      brandOnWhiteGrade: wcagGrade(contrastRatio(brand, bg)),
      fgOnBrand: contrastRatio(brandFg, brand),
      fgOnBrandGrade: wcagGrade(contrastRatio(brandFg, brand)),
      fgOnBrandApca: apcaContrast(brandFg, brand),
      inkOnBg: contrastRatio(ink, bg),
      inkOnBgGrade: wcagGrade(contrastRatio(ink, bg)),
      inkOnBgApca: apcaContrast(ink, bg),
      darkInkOnBg: contrastRatio(darkInk, darkBg),
      darkInkOnBgGrade: wcagGrade(contrastRatio(darkInk, darkBg)),
      darkInkOnBgApca: apcaContrast(darkInk, darkBg)
    }
  };
}

/* ==================== DETERMINISTIC NON-COLLIDING SEED GENERATOR ==================== */

export function hashSeedString(str) {
  let h = 2166136261 >>> 0;
  const s = String(str || 'brand-vi-architect');
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function createSeededRng(seedInput) {
  let a = typeof seedInput === 'number' ? seedInput >>> 0 : hashSeedString(seedInput);
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Generates 6 unique, WCAG 2.2 AA/AAA-verified, non-colliding OKLCH brand palettes
 * from a brand seed, optional primary/secondary hex, aesthetic style, and avoided sibling hexes.
 */
export function generateBrandPalettes({
  seed = 'Brand',
  salt = 0,
  primaryHex = '',
  secondaryHex = '',
  style = 'oriental', // 'oriental' | 'modern' | 'mixed'
  avoidHexes = [],
  minDeltaE = 0.12
} = {}) {
  const rng = createSeededRng(`${seed}::${style}::${salt}`);
  const avoidNorm = avoidHexes.map(normalizeHex).filter(Boolean);
  const usedBrands = [...avoidNorm];

  const baseHex = normalizeHex(primaryHex);
  const baseHue = baseHex ? hexToOklch(baseHex).h : Math.round(rng() * 360);
  const baseChroma = baseHex ? Math.max(0.055, Math.min(0.14, hexToOklch(baseHex).C)) : 0.085;

  const minDistTo = (hex, list) =>
    list.length === 0 ? Infinity : Math.min(...list.map(ex => oklabDeltaE(hex, ex)));
  const isTooClose = hex => minDistTo(hex, usedBrands) < minDeltaE;

  const pickNonCollidingBrand = (targetL, targetC, targetH, bgRef) => {
    const startH = ((targetH % 360) + 360) % 360;
    let bestCandidate = null;
    let bestScore = -1;

    for (let attempt = 0; attempt < 36; attempt++) {
      const pass = Math.floor(attempt / 12);
      const step = attempt % 12;
      const h = (startH + step * 37 + pass * 19) % 360;
      let L = targetL;
      let C = targetC;
      if (pass === 1) {
        C = Math.min(0.155, Math.max(targetC + 0.045, 0.105));
        L = Math.max(0.22, Math.min(0.54, targetL + (step % 2 === 0 ? 0.07 : -0.08)));
      } else if (pass === 2) {
        C = 0.145;
        L = step % 2 === 0 ? 0.48 : 0.25;
      }

      const candidate = solveOklchForContrast({ L, C, h }, bgRef, 4.8, false);
      const distAll = minDistTo(candidate, usedBrands);
      const distAvoid = minDistTo(candidate, avoidNorm);
      // Prioritize strict separation from avoided sibling hexes, then intra-pack diversity
      const score = Math.min(distAvoid, distAll * 0.99);
      if (score > bestScore) {
        bestScore = score;
        bestCandidate = candidate;
      }
      if (distAll >= minDeltaE && distAvoid >= minDeltaE) {
        usedBrands.push(candidate);
        return candidate;
      }
    }

    const chosen = bestCandidate || solveOklchForContrast({ L: targetL, C: targetC, h: startH }, bgRef, 4.8, false);
    usedBrands.push(chosen);
    return chosen;
  };

  const strategies =
    style === 'oriental'
      ? [
          {
            key: 's1', short: 'S1',
            nameZh: '水墨宣纸 · 正色印章', nameEn: 'Ink-Wash Xuan Paper + Vermilion Seal',
            ratio: '82 / 14 / 4', surfaceTemp: 'xuan', harmony: 'shanshui',
            L: 0.34, C: Math.min(0.075, baseChroma * 0.85), hOffset: 0, eyeHex: secondaryHex || '#B83227'
          },
          {
            key: 's2', short: 'S2',
            nameZh: '青绿山水 · 矿物丹青', nameEn: 'Mineral Shanshui Blue-Green',
            ratio: '78 / 16 / 6', surfaceTemp: 'xuan', harmony: 'split',
            L: 0.39, C: 0.088, hOffset: baseHex ? 28 : 165 - baseHue, eyeHex: secondaryHex || '#B63E2E'
          },
          {
            key: 's3', short: 'S3',
            nameZh: '浅绛山居 · 赭石古纸', nameEn: 'Shallow-Ochre & Aged Paper',
            ratio: '80 / 14 / 6', surfaceTemp: 'warm', harmony: 'analogous',
            L: 0.43, C: 0.092, hOffset: baseHex ? -38 : 42 - baseHue, eyeHex: secondaryHex || '#2C4A52'
          },
          {
            key: 's4', short: 'S4',
            nameZh: '宋瓷天青 · 烟雨素雅', nameEn: 'Song Celadon & Mist Porcelain',
            ratio: '84 / 12 / 4', surfaceTemp: 'cool', harmony: 'shanshui',
            L: 0.40, C: 0.068, hOffset: baseHex ? 62 : 206 - baseHue, eyeHex: secondaryHex || '#A83228'
          },
          {
            key: 's5', short: 'S5',
            nameZh: '青花黛蓝 · 书院清峻', nameEn: 'Porcelain Indigo Academy',
            ratio: '82 / 14 / 4', surfaceTemp: 'cool', harmony: 'complementary',
            L: 0.35, C: 0.090, hOffset: baseHex ? 115 : 248 - baseHue, eyeHex: secondaryHex || '#9C4D36'
          },
          {
            key: 's6', short: 'S6',
            nameZh: '沉香大漆 · 雅集金褐', nameEn: 'Aged Lacquer & Agarwood',
            ratio: '78 / 16 / 6', surfaceTemp: 'xuan', harmony: 'shanshui',
            L: 0.37, C: 0.065, hOffset: baseHex ? -110 : 56 - baseHue, eyeHex: secondaryHex || '#A62C22'
          }
        ]
      : style === 'modern'
        ? [
            {
              key: 's1', short: 'S1',
              nameZh: '原标秩序 · 单色微偏灰', nameEn: 'Seed Mono + Tinted Neutrals',
              ratio: '80 / 14 / 6', surfaceTemp: 'tinted', harmony: 'mono',
              L: 0.38, C: baseChroma, hOffset: 0, eyeHex: secondaryHex
            },
            {
              key: 's2', short: 'S2',
              nameZh: '互补双色 · 高转化电商', nameEn: 'Complementary Dual-Accent CTA',
              ratio: '78 / 15 / 7', surfaceTemp: 'neutral', harmony: 'complementary',
              L: 0.41, C: Math.min(0.135, baseChroma * 1.15), hOffset: 12, eyeHex: secondaryHex
            },
            {
              key: 's3', short: 'S3',
              nameZh: '邻近人文 · 温暖编辑感', nameEn: 'Analogous Warm Editorial',
              ratio: '80 / 14 / 6', surfaceTemp: 'warm', harmony: 'analogous',
              L: 0.42, C: Math.min(0.105, baseChroma * 0.95), hOffset: 34, eyeHex: secondaryHex
            },
            {
              key: 's4', short: 'S4',
              nameZh: '静奢低饱 · 画廊高对比', nameEn: 'Quiet Luxury Low-Chroma',
              ratio: '84 / 12 / 4', surfaceTemp: 'warm', harmony: 'mono',
              L: 0.28, C: 0.032, hOffset: -16, eyeHex: secondaryHex
            },
            {
              key: 's5', short: 'S5',
              nameZh: '冷峻工程 · 深邃高精密', nameEn: 'Architectural Deep Precision',
              ratio: '80 / 14 / 6', surfaceTemp: 'cool', harmony: 'split',
              L: 0.35, C: 0.088, hOffset: 145, eyeHex: secondaryHex
            },
            {
              key: 's6', short: 'S6',
              nameZh: '分裂互补 · 活力消费品', nameEn: 'Split-Complementary Vibrant',
              ratio: '76 / 16 / 8', surfaceTemp: 'neutral', harmony: 'split',
              L: 0.44, C: 0.13, hOffset: -135, eyeHex: secondaryHex
            }
          ]
        : [
            {
              key: 's1', short: 'S1',
              nameZh: '水墨新中式 · 宣纸朱砂', nameEn: 'Neo-Oriental Ink & Seal',
              ratio: '82 / 14 / 4', surfaceTemp: 'xuan', harmony: 'shanshui',
              L: 0.34, C: Math.min(0.08, baseChroma * 0.85), hOffset: 0, eyeHex: secondaryHex || '#B83227'
            },
            {
              key: 's2', short: 'S2',
              nameZh: '千里青绿 · 东方现代融合', nameEn: 'Blue-Green Shanshui Modern',
              ratio: '78 / 16 / 6', surfaceTemp: 'xuan', harmony: 'split',
              L: 0.40, C: 0.095, hOffset: 38, eyeHex: secondaryHex || '#B63E2E'
            },
            {
              key: 's3', short: 'S3',
              nameZh: '汝窑天青 · 极简科技感', nameEn: 'Celadon Tech Restraint',
              ratio: '82 / 12 / 6', surfaceTemp: 'cool', harmony: 'analogous',
              L: 0.41, C: 0.085, hOffset: 95, eyeHex: secondaryHex
            },
            {
              key: 's4', short: 'S4',
              nameZh: '富春浅绛 · 温润匠心', nameEn: 'Fuchun Ochre Craft',
              ratio: '78 / 14 / 8', surfaceTemp: 'warm', harmony: 'analogous',
              L: 0.43, C: 0.095, hOffset: -52, eyeHex: secondaryHex
            },
            {
              key: 's5', short: 'S5',
              nameZh: '静奢玄墨 · 国际画廊', nameEn: 'Obsidian Quiet Luxury',
              ratio: '84 / 12 / 4', surfaceTemp: 'warm', harmony: 'mono',
              L: 0.25, C: 0.028, hOffset: -18, eyeHex: secondaryHex
            },
            {
              key: 's6', short: 'S6',
              nameZh: '互补双色 · 品牌破圈活力', nameEn: 'Complementary High-Conversion',
              ratio: '76 / 16 / 8', surfaceTemp: 'neutral', harmony: 'complementary',
              L: 0.42, C: 0.125, hOffset: 168, eyeHex: secondaryHex
            }
          ];

  return strategies.map((st, idx) => {
    const jitter = Math.round((rng() - 0.5) * 16);
    const bgPreview = st.surfaceTemp === 'xuan' ? '#FAF7F0' : st.surfaceTemp === 'warm' ? '#FDFBF7' : '#FFFFFF';
    const brandHex =
      idx === 0 && baseHex && !isTooClose(baseHex)
        ? (() => {
            const safe = solveOklchForContrast(baseHex, bgPreview, 4.6, false);
            usedBrands.push(safe);
            return safe;
          })()
        : pickNonCollidingBrand(st.L, st.C, baseHue + st.hOffset + jitter, bgPreview);

    const ramp = deriveBrandRamp(brandHex, {
      surfaceTemp: st.surfaceTemp,
      harmony: st.harmony,
      eyeHex: st.eyeHex
    });

    return {
      id: st.key,
      short: st.short,
      nameZh: st.nameZh,
      nameEn: st.nameEn,
      ratio: st.ratio,
      style,
      seed: `${seed}#${salt}`,
      surfaceTemp: st.surfaceTemp,
      harmony: st.harmony,
      light: ramp.light,
      dark: ramp.dark,
      semantic: ramp.semantic,
      oklch: ramp.oklch,
      metrics: ramp.metrics
    };
  });
}
