#!/usr/bin/env node
/**
 * Brand VI Architect v8.0 — Non-Colliding OKLCH & Oriental Traditional Palette Generator CLI
 *
 * Eliminates multi-client / sibling-site color collisions by synthesizing 6 brand-unique,
 * WCAG 2.2 AA/AAA + APCA verified palettes from a brand seed, optional primary/secondary hex,
 * aesthetic track (oriental | modern | mixed), and optional --avoid sibling hex list.
 *
 * Usage:
 *   node generate-palettes.mjs --seed "云溪茶舍" [--style oriental|modern|mixed]
 *     [--primary "#1F544A"] [--secondary "#B83227"] [--avoid "#3D473C,#0F766E"]
 *     [--salt 0] [--out ./vi-system/palettes.json] [--format text|json]
 */

import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { generateBrandPalettes, formatOklch, apcaGrade } from './lib/color-math.mjs';
import { findNearestTraditionalColor } from './lib/traditional-colors.mjs';

export function buildPalettePack(options = {}) {
  const palettes = generateBrandPalettes(options).map(p => {
    const nearestBrand = findNearestTraditionalColor(p.light.brand);
    const nearestEye = findNearestTraditionalColor(p.light.eye);
    return {
      ...p,
      nearestTraditional: {
        brand: { nameZh: nearestBrand.nameZh, nameEn: nearestBrand.nameEn, hex: nearestBrand.hex, deltaE: nearestBrand.deltaE },
        eye: { nameZh: nearestEye.nameZh, nameEn: nearestEye.nameEn, hex: nearestEye.hex, deltaE: nearestEye.deltaE }
      },
      sixSlots: {
        field: p.light.bg,
        surface: p.light.surface,
        ink: p.light.ink,
        rule: p.light.line,
        bone: p.light.brand,
        eye: p.light.eye
      }
    };
  });

  return {
    schema: 'brand-vi-architect/palettes-v1',
    generatedAt: new Date().toISOString(),
    seed: options.seed || 'Brand',
    style: options.style || 'modern',
    salt: Number(options.salt || 0),
    avoidedHexes: options.avoidHexes || [],
    palettes
  };
}

function parseCliArgs(argv) {
  const args = {
    seed: 'Brand Studio',
    style: 'modern',
    salt: 0,
    primaryHex: '',
    secondaryHex: '',
    avoidHexes: [],
    out: '',
    format: 'text'
  };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--seed' && argv[i + 1]) args.seed = argv[++i];
    else if (a === '--style' && argv[i + 1]) args.style = argv[++i];
    else if (a === '--salt' && argv[i + 1]) args.salt = Number(argv[++i]) || 0;
    else if (a === '--primary' && argv[i + 1]) args.primaryHex = argv[++i];
    else if (a === '--secondary' && argv[i + 1]) args.secondaryHex = argv[++i];
    else if (a === '--avoid' && argv[i + 1]) {
      args.avoidHexes = argv[++i].split(',').map(s => s.trim()).filter(Boolean);
    } else if (a === '--out' && argv[i + 1]) args.out = argv[++i];
    else if (a === '--format' && argv[i + 1]) args.format = argv[++i];
    else if (a === '--help' || a === '-h') args.help = true;
  }
  return args;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const args = parseCliArgs(process.argv.slice(2));
  if (args.help) {
    console.log(
      'Usage: node generate-palettes.mjs --seed "<Brand>" [--style modern|oriental|mixed] [--primary "#HEX"] [--secondary "#HEX"] [--avoid "#HEX1,#HEX2"] [--salt 0] [--out palettes.json] [--format text|json]'
    );
    process.exit(0);
  }

  const pack = buildPalettePack(args);
  if (args.out) {
    const abs = path.resolve(args.out);
    fs.mkdirSync(path.dirname(abs), { recursive: true });
    fs.writeFileSync(abs, JSON.stringify(pack, null, 2) + '\n', 'utf8');
  }

  if (args.format === 'json') {
    console.log(JSON.stringify(pack, null, 2));
  } else {
    console.log(`\nBrand VI Architect v8.0 — 6 Non-Colliding OKLCH Palettes for "${pack.seed}" (style=${pack.style}, salt=${pack.salt})`);
    if (pack.avoidedHexes.length) console.log(`Avoided sibling hexes: ${pack.avoidedHexes.join(', ')}`);
    console.log('');
    for (const p of pack.palettes) {
      const slotLine =
        pack.style === 'modern'
          ? `     Canvas ${p.light.bg} · Surface ${p.light.surface} · Primary ${p.light.brand} (${formatOklch(p.light.brand)}) · Accent ${p.light.eye}`
          : `     场 ${p.light.bg} · 面 ${p.light.surface} · 骨 ${p.light.brand} (${formatOklch(p.light.brand)}, 近「${p.nearestTraditional.brand.nameZh}」) · 眼 ${p.light.eye}`;
      console.log(
        `  ${p.short} ${p.nameZh} (${p.ratio})\n` +
        `${slotLine}\n` +
        `     Dark: Bg ${p.dark.bg} · Primary ${p.dark.brand} · Accent ${p.dark.eye} | CTA ${p.metrics.fgOnBrand}:1 (${p.metrics.fgOnBrandGrade}, ${apcaGrade(p.metrics.fgOnBrandApca)})`
      );
    }
    if (args.out) console.log(`\n✓ Written to ${args.out}`);
  }
}
