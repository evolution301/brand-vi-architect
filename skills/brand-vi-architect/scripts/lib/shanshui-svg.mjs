/**
 * Brand VI Architect v8.0 — Zero-Dependency Procedural SVG Shanshui & Ink-Wash Generator
 *
 * Inspired by Song Dynasty landscape scrolls (马远/夏圭「一角半边」留白构图, 墨分五色)
 * and procedural vector landscape math (shan-shui-inf).
 * Generates deterministic, brand-seeded vector graphics with zero raster images:
 *   1. Layered Shanshui mountain peaks + mist bands + contour strokes + water ripples
 *   2. Dry-brush ink-wash calligraphic stroke (feTurbulence + feDisplacementMap)
 *   3. Dynamic Vermilion Seal Stamp (朱砂闲章) carving the brand's actual characters
 *   4. Song Dynasty ice-crackle / window lattice architectural border
 */

import { createSeededRng } from './color-math.mjs';

function escapeXml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * Generates a deterministic procedural SVG Chinese Ink-Wash Landscape (千里远山烟岚).
 */
export function buildShanshuiSvg({
  seed = 'Brand',
  width = 480,
  height = 200,
  inkColor = 'var(--ink, #171918)',
  brandColor = 'var(--brand, #1F544A)',
  eyeColor = 'var(--eye, #B83227)',
  bgColor = 'var(--bg, #FAF7F0)',
  idPrefix = 'ss',
  darkMode = false,
  includeSeal = true,
  brandName = ''
} = {}) {
  const rng = createSeededRng(`shanshui::${seed}`);
  const uid = `${idPrefix}_${Math.floor(rng() * 1e6)}`;

  // 4 layered ranges: far mist -> mid ridge -> main peak -> near cliff
  const layers = [
    { baseY: height * 0.72, amp: height * 0.36, peakX: 0.25 + rng() * 0.2, freq: 1.6, opTop: darkMode ? 0.22 : 0.12, fill: brandColor, ridgeOp: 0.18 },
    { baseY: height * 0.78, amp: height * 0.44, peakX: 0.62 + rng() * 0.2, freq: 2.1, opTop: darkMode ? 0.34 : 0.22, fill: brandColor, ridgeOp: 0.28 },
    { baseY: height * 0.84, amp: height * 0.30, peakX: 0.42 + rng() * 0.25, freq: 2.8, opTop: darkMode ? 0.46 : 0.34, fill: inkColor, ridgeOp: 0.36 },
    { baseY: height * 0.90, amp: height * 0.20, peakX: 0.76 + rng() * 0.16, freq: 3.4, opTop: darkMode ? 0.62 : 0.52, fill: inkColor, ridgeOp: 0.5 }
  ];

  const defs = [];
  const paths = [];

  layers.forEach((ly, li) => {
    const phase1 = rng() * Math.PI * 2;
    const phase2 = rng() * Math.PI * 2;
    const phase3 = rng() * Math.PI * 2;
    const gradId = `${uid}_g${li}`;

    defs.push(
      `<linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">` +
      `<stop offset="0%" stop-color="${ly.fill}" stop-opacity="${ly.opTop}"/>` +
      `<stop offset="68%" stop-color="${ly.fill}" stop-opacity="${(ly.opTop * 0.38).toFixed(3)}"/>` +
      `<stop offset="100%" stop-color="${bgColor}" stop-opacity="0"/>` +
      `</linearGradient>`
    );

    const steps = 48;
    const pts = [];
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const x = Number((t * width).toFixed(1));
      // Gaussian peak envelope (Ma Yuan asymmetric corner composition)
      const dist = t - ly.peakX;
      const env = Math.exp(-(dist * dist) / (0.045 + li * 0.012));
      const secEnv = 0.42 * Math.exp(-((t - (1 - ly.peakX * 0.85)) ** 2) / 0.07);
      // Multi-octave harmonic crags (皴法轮廓)
      const h1 = Math.sin(t * Math.PI * ly.freq + phase1) * 0.5 + 0.5;
      const h2 = Math.sin(t * Math.PI * (ly.freq * 2.3) + phase2) * 0.25 + 0.25;
      const h3 = Math.cos(t * Math.PI * (ly.freq * 5.1) + phase3) * 0.1;
      const ridge = (env + secEnv) * (0.55 + 0.45 * h1 + 0.24 * h2 + h3);
      const y = Number(Math.max(10, Math.min(height - 6, ly.baseY - ridge * ly.amp)).toFixed(1));
      pts.push([x, y]);
    }

    const lineD = pts.map((p, idx) => `${idx === 0 ? 'M' : 'L'}${p[0]} ${p[1]}`).join(' ');
    const areaD = `${lineD} L${width} ${height} L0 ${height} Z`;

    paths.push(`<path d="${areaD}" fill="url(#${gradId})"/>`);
    // Delicate ink brush ridge outline (山脊枯笔线)
    paths.push(`<path d="${lineD}" fill="none" stroke="${ly.fill}" stroke-opacity="${ly.ridgeOp}" stroke-width="${li === 3 ? 1.4 : 0.9}"/>`);

    // Subtle mist band between mid and near ranges (留白云岚)
    if (li === 1) {
      const mistY = Number((height * 0.68).toFixed(1));
      paths.push(
        `<ellipse cx="${(width * 0.46).toFixed(1)}" cy="${mistY}" rx="${(width * 0.42).toFixed(1)}" ry="${(height * 0.09).toFixed(1)}" fill="${bgColor}" fill-opacity="${darkMode ? 0.28 : 0.56}"/>`
      );
    }
  });

  // Distant ink water ripples (平远水纹)
  const waterY1 = (height * 0.91).toFixed(1);
  const waterY2 = (height * 0.955).toFixed(1);
  paths.push(
    `<path d="M${(width * 0.08).toFixed(1)} ${waterY1} Q${(width * 0.22).toFixed(1)} ${(Number(waterY1) - 3).toFixed(1)} ${(width * 0.36).toFixed(1)} ${waterY1}" fill="none" stroke="${inkColor}" stroke-opacity="0.22" stroke-width="0.9"/>`,
    `<path d="M${(width * 0.16).toFixed(1)} ${waterY2} Q${(width * 0.30).toFixed(1)} ${(Number(waterY2) + 2.5).toFixed(1)} ${(width * 0.48).toFixed(1)} ${waterY2}" fill="none" stroke="${inkColor}" stroke-opacity="0.16" stroke-width="0.8"/>`
  );

  // Solitary misty moon / sun disc in quiet sky (留白素月)
  const moonX = (width * (0.14 + rng() * 0.14)).toFixed(1);
  const moonY = (height * (0.20 + rng() * 0.10)).toFixed(1);
  paths.push(
    `<circle cx="${moonX}" cy="${moonY}" r="${Math.max(8, Math.round(height * 0.065))}" fill="${eyeColor}" fill-opacity="${darkMode ? 0.48 : 0.18}"/>`
  );

  // Optional tiny vermilion seal stamp (朱砂闲章)
  if (includeSeal) {
    const sx = width - 38;
    const sy = 16;
    const glyph = extractSealGlyph(brandName || seed);
    paths.push(
      `<g transform="translate(${sx},${sy})">` +
      `<rect x="0" y="0" width="22" height="22" rx="2" fill="${eyeColor}" fill-opacity="0.92"/>` +
      `<rect x="2.2" y="2.2" width="17.6" height="17.6" rx="1" fill="none" stroke="#FAF7F0" stroke-width="0.8" stroke-opacity="0.8"/>` +
      `<text x="11" y="14.5" text-anchor="middle" fill="#FAF7F0" font-size="10.5" font-weight="700" font-family="'Noto Serif SC','Songti SC',Georgia,serif">${escapeXml(glyph)}</text>` +
      `</g>`
    );
  }

  return (
    `<svg viewBox="0 0 ${width} ${height}" width="100%" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Procedural Shanshui Ink Landscape">` +
    `<defs>${defs.join('')}</defs>` +
    `<rect width="${width}" height="${height}" fill="${bgColor}"/>` +
    paths.join('') +
    `</svg>`
  );
}

/**
 * Extracts 1 crisp seal character (Chinese char if present, else uppercase initial)
 * for inline miniature chop seals.
 */
export function extractSealGlyph(name) {
  const clean = String(name || '印').trim();
  const cjk = clean.match(/[\u4e00-\u9fff]/);
  if (cjk) return cjk[0];
  const alpha = clean.match(/[A-Za-z]/);
  return alpha ? alpha[0].toUpperCase() : '印';
}

/**
 * Builds a traditional 2x2 or 1-character Vermilion Chop Seal SVG (朱砂印章)
 * carved live from the brand's actual name.
 */
export function buildBrandSealSvg({
  brandName = '雅集',
  eyeColor = '#B83227',
  paperColor = '#FAF7F0',
  size = 44,
  style = 'yin' // 'yin' (白文朱底) | 'yang' (朱文白底)
} = {}) {
  const clean = String(brandName || '雅集').trim();
  const cjkChars = clean.match(/[\u4e00-\u9fff]/g) || [];
  let chars;
  if (cjkChars.length >= 4) chars = cjkChars.slice(0, 4);
  else if (cjkChars.length === 3) chars = [cjkChars[0], cjkChars[1], cjkChars[2], '印'];
  else if (cjkChars.length === 2) chars = [cjkChars[0], cjkChars[1], '之', '印'];
  else if (cjkChars.length === 1) chars = [cjkChars[0], '印'];
  else {
    const words = clean.replace(/[^A-Za-z0-9]/g, '').toUpperCase() || 'VI';
    chars = words.length >= 2 ? [words[0], words[1]] : [words[0]];
  }

  const isYin = style !== 'yang';
  const bg = isYin ? eyeColor : paperColor;
  const fg = isYin ? paperColor : eyeColor;

  let textNodes = '';
  if (chars.length === 4) {
    // Traditional right-to-left top-to-bottom 4-char seal layout
    const pos = [
      [30, 20, chars[0]],
      [30, 36, chars[1]],
      [14, 20, chars[2]],
      [14, 36, chars[3]]
    ];
    textNodes = pos
      .map(
        ([x, y, ch]) =>
          `<text x="${x}" y="${y}" text-anchor="middle" fill="${fg}" font-size="13" font-weight="700" font-family="'Noto Serif SC','Songti SC','STSong',serif">${escapeXml(ch)}</text>`
      )
      .join('');
  } else if (chars.length === 2) {
    textNodes =
      `<text x="22" y="19" text-anchor="middle" fill="${fg}" font-size="14" font-weight="700" font-family="'Noto Serif SC','Songti SC','STSong',serif">${escapeXml(chars[0])}</text>` +
      `<text x="22" y="36" text-anchor="middle" fill="${fg}" font-size="14" font-weight="700" font-family="'Noto Serif SC','Songti SC','STSong',serif">${escapeXml(chars[1])}</text>`;
  } else {
    textNodes = `<text x="22" y="29" text-anchor="middle" fill="${fg}" font-size="22" font-weight="700" font-family="'Noto Serif SC','Songti SC','STSong',serif">${escapeXml(chars[0])}</text>`;
  }

  return (
    `<svg width="${size}" height="${size}" viewBox="0 0 44 44" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeXml(clean)} Seal Stamp">` +
    `<rect x="1.5" y="1.5" width="41" height="41" rx="3" fill="${bg}" stroke="${eyeColor}" stroke-width="2.2"/>` +
    `<rect x="4.5" y="4.5" width="35" height="35" rx="1.5" fill="none" stroke="${fg}" stroke-width="0.9" stroke-opacity="0.72"/>` +
    textNodes +
    `</svg>`
  );
}
