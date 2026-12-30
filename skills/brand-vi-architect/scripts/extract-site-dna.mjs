#!/usr/bin/env node
/**
 * Brand VI Architect v7.0 — Stage 0 Legacy Site DNA Extractor
 *
 * Scans an existing website codebase (CSS/SCSS/HTML/PHP/theme.json/Tailwind) to:
 *   1. Inventory all colors, cluster near-duplicate clutter, and detect candidate brand primary Hex
 *   2. Inventory all font-family stacks and border-radius fragmentation
 *   3. Locate existing logo/favicon assets and conflicting design docs
 *   4. Emit a structured Stage 0 Conflict Diagnostic Report (.md) + Workbench-importable V0 Baseline (.json)
 *
 * Usage:
 *   node extract-site-dna.mjs <project-dir> [--out-report ./legacy-audit-report.md] [--out-baseline ./v0-baseline.json] [--brand "Brand Name"]
 */

import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { normalizeHex, hexToRgb, rgbToHsl, perceptualDistance, contrastRatio } from './lib/color-math.mjs';

const IGNORE_DIRS = new Set(['node_modules', '.git', '.next', 'dist', 'build', '_backup_pre_vi', 'vendor']);
const CODE_EXTS = new Set(['.css', '.scss', '.html', '.htm', '.php', '.jsx', '.tsx', '.vue', '.json']);
const ASSET_EXTS = new Set(['.svg', '.png', '.webp', '.ico', '.jpg', '.jpeg']);

function walkProject(dir) {
  const codeFiles = [];
  const assetFiles = [];
  const docFiles = [];

  function visit(current) {
    for (const entry of fs.readdirSync(current, { withFileTypes: true })) {
      if (IGNORE_DIRS.has(entry.name)) continue;
      const full = path.join(current, entry.name);
      if (entry.isDirectory()) {
        visit(full);
      } else {
        const ext = path.extname(entry.name).toLowerCase();
        if (CODE_EXTS.has(ext)) codeFiles.push(full);
        if (ASSET_EXTS.has(ext) && /logo|brand|mark|favicon|icon/i.test(entry.name)) {
          assetFiles.push(full);
        }
        if (ext === '.md' && /design|brand|vi|style|guide|agents|claude/i.test(entry.name)) {
          docFiles.push(full);
        }
      }
    }
  }

  const stat = fs.statSync(dir);
  if (stat.isFile()) codeFiles.push(dir);
  else visit(dir);

  return { codeFiles, assetFiles, docFiles };
}

function clusterNearDuplicates(sortedColors) {
  const clusters = [];
  const visited = new Set();
  for (let i = 0; i < sortedColors.length; i++) {
    const base = sortedColors[i];
    if (visited.has(base.hex)) continue;
    const members = [base];
    visited.add(base.hex);
    for (let j = i + 1; j < sortedColors.length; j++) {
      const other = sortedColors[j];
      if (visited.has(other.hex)) continue;
      if (perceptualDistance(base.hex, other.hex) < 24) {
        members.push(other);
        visited.add(other.hex);
      }
    }
    if (members.length >= 2) clusters.push(members);
  }
  return clusters;
}

export function extractSiteDna(targetPath, options = {}) {
  const absRoot = path.resolve(targetPath);
  const { codeFiles, assetFiles, docFiles } = walkProject(absRoot);

  const colorCounts = new Map();
  const fontCounts = new Map();
  const radiusCounts = new Map();

  for (const fp of codeFiles) {
    const text = fs.readFileSync(fp, 'utf8');

    // Colors (#RGB and #RRGGBB)
    const hexMatches = text.match(/#(?:[0-9a-fA-F]{6}|[0-9a-fA-F]{3})\b/g) || [];
    for (const raw of hexMatches) {
      const hex = normalizeHex(raw);
      if (hex) colorCounts.set(hex, (colorCounts.get(hex) || 0) + 1);
    }

    // Font families (handles quoted family names like 'Open Sans', sans-serif)
    const fontRe = /font-family\s*:\s*([^;}{"\n]+)/gi;
    let m;
    while ((m = fontRe.exec(text)) !== null) {
      const stack = m[1].trim().replace(/\s+/g, ' ');
      if (stack && !stack.startsWith('var(')) {
        fontCounts.set(stack, (fontCounts.get(stack) || 0) + 1);
      }
    }

    // Border radii
    const radRe = /border-radius\s*:\s*([^;}{"']+)/gi;
    while ((m = radRe.exec(text)) !== null) {
      const val = m[1].trim().toLowerCase();
      if (val && !val.startsWith('var(')) {
        radiusCounts.set(val, (radiusCounts.get(val) || 0) + 1);
      }
    }
  }

  const colors = Array.from(colorCounts.entries())
    .map(([hex, count]) => {
      const hsl = rgbToHsl(hexToRgb(hex));
      return { hex, count, saturation: Math.round(hsl.s), lightness: Math.round(hsl.l) };
    })
    .sort((a, b) => b.count - a.count);

  const fonts = Array.from(fontCounts.entries())
    .map(([stack, count]) => ({ stack, count }))
    .sort((a, b) => b.count - a.count);

  const radii = Array.from(radiusCounts.entries())
    .map(([value, count]) => ({ value, count }))
    .sort((a, b) => b.count - a.count);

  const duplicateClusters = clusterNearDuplicates(colors);

  // Pick strongest chromatic, non-extreme candidate as legacy primary brand hex
  const candidatePrimary =
    colors.find(c => c.saturation >= 18 && c.lightness >= 14 && c.lightness <= 65)?.hex ||
    colors.find(c => c.hex !== '#FFFFFF' && c.hex !== '#000000')?.hex ||
    '#3D473C';

  const conflicts = [];
  if (colors.length > 14) {
    conflicts.push(`Color sprawl: ${colors.length} distinct hex colors found (${duplicateClusters.length} near-duplicate cluster(s)).`);
  }
  if (fonts.length > 3) {
    conflicts.push(`Font fragmentation: ${fonts.length} distinct font-family declarations found (target: max 2–3).`);
  }
  const nonExtremeRadii = radii.filter(r => r.value !== '0' && r.value !== '0px' && r.value !== '50%' && r.value !== '999px');
  if (nonExtremeRadii.length > 4) {
    conflicts.push(`Geometry drift: ${nonExtremeRadii.length} distinct border-radius values (${nonExtremeRadii.slice(0, 6).map(r => r.value).join(', ')}).`);
  }
  if (docFiles.length > 2) {
    conflicts.push(`Potential conflicting design docs: ${docFiles.length} markdown guide/rule files detected — archive obsolete ones into _backup_pre_vi/.`);
  }

  const brandName = options.brandName || path.basename(absRoot);
  const relAssets = assetFiles.map(f => path.relative(absRoot, f));
  const relDocs = docFiles.map(f => path.relative(absRoot, f));

  const reportMd = `# Stage 0 · Legacy Visual Asset & Conflict Diagnostic Report

- **Scanned Target**: \`${absRoot}\`
- **Files Analyzed**: ${codeFiles.length} code/style files · ${relAssets.length} logo/icon assets · ${relDocs.length} existing design/rule docs
- **Detected Candidate Primary Brand Color**: \`${candidatePrimary}\` (Contrast on \`#FFFFFF\`: **${contrastRatio(candidatePrimary, '#FFFFFF')}:1**)

---

## 1. Keep vs Clean Summary

| Category | Keep (Existing Brand Equity) | Clean / Converge (Detected Conflicts) |
|---|---|---|
| **Brand Color** | \`${candidatePrimary}\` (top chromatic anchor) | ${colors.length} total hex values (${duplicateClusters.length} near-duplicate clusters) |
| **Typography** | Primary stack: ${fonts[0] ? `\`${fonts[0].stack}\`` : 'None declared'} | ${fonts.length} distinct font stacks detected |
| **Geometry** | Dominant radius: ${radii[0] ? `\`${radii[0].value}\`` : '0px'} | ${nonExtremeRadii.length} non-standard border-radius variants |
| **Assets & Docs** | ${relAssets.length ? relAssets.slice(0, 5).map(a => `\`${a}\``).join(', ') : 'No logo/favicon assets found'} | ${relDocs.length ? relDocs.map(d => `\`${d}\``).join(', ') : 'No legacy docs detected'} |

## 2. Detected Conflicts & Technical Debt
${conflicts.length ? conflicts.map(c => `- **Conflict**: ${c}`).join('\n') : '- Clean baseline: no severe fragmentation detected.'}

## 3. Top Color Inventory
| Hex | Occurrences | Saturation | Lightness | Contrast on White |
|---|---:|---:|---:|---:|
${colors.slice(0, 12).map(c => `| \`${c.hex}\` | ${c.count} | ${c.saturation}% | ${c.lightness}% | ${contrastRatio(c.hex, '#FFFFFF')}:1 |`).join('\n') || '| — | 0 | — | — | — |'}

${duplicateClusters.length ? `## 4. Near-Duplicate Color Clusters (Consolidate Immediately)\n${duplicateClusters.slice(0, 6).map((cl, idx) => `${idx + 1}. ${cl.map(c => `\`${c.hex}\` (${c.count}×)`).join(' · ')}`).join('\n')}\n` : ''}
## Next Step
Import the generated \`v0-baseline.json\` into **Brand VI Architect v7.0 Workbench** to compare your legacy brand primary (\`${candidatePrimary}\`) live against clean typographic, component, and Dark/RTL systems.
`;

  const baselineJson = {
    schema: 'brand-vi-architect/handoff-v3',
    savedAt: new Date().toISOString(),
    brandName,
    customBrandHex: candidatePrimary,
    themeMode: 'light',
    overallNote: `Legacy Stage 0 baseline extracted from ${path.basename(absRoot)}: ${colors.length} hex colors, ${fonts.length} font stacks, ${radii.length} border-radii detected.${conflicts.length ? ' Conflicts: ' + conflicts.join(' | ') : ''}`,
    selectedKeys: {
      palette: 'p1',
      font: 'f1',
      motif: 'm1',
      btn: 'b1',
      voice: 'v1',
      header: 'h1',
      hero: 'hr1',
      commercial: 'cm1',
      form: 'fm1',
      footer: 'ft1',
      post: 'ps1',
      p404: 'e1',
      ty: 'ty1',
      media: 'md1'
    },
    decisions: {
      mode: { value: 'full', label: 'Legacy Site Full Refactor', note: `Extracted from ${codeFiles.length} files` },
      logo: { value: 'keep', label: 'Keep existing Logo and add <48px 75% optical compensation', note: relAssets.slice(0, 3).join(', ') }
    },
    extractedMeta: {
      scannedCodeFiles: codeFiles.length,
      colorCount: colors.length,
      fontCount: fonts.length,
      radiusCount: radii.length,
      duplicateClusterCount: duplicateClusters.length,
      assets: relAssets,
      docs: relDocs
    }
  };

  return { reportMd, baselineJson, stats: { colors, fonts, radii, duplicateClusters, conflicts, candidatePrimary } };
}

function parseCliArgs(argv) {
  const args = { target: '', outReport: '', outBaseline: '', brandName: '' };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--out-report' && argv[i + 1]) args.outReport = argv[++i];
    else if (a === '--out-baseline' && argv[i + 1]) args.outBaseline = argv[++i];
    else if (a === '--brand' && argv[i + 1]) args.brandName = argv[++i];
    else if (a === '--help' || a === '-h') args.help = true;
    else if (!a.startsWith('--') && !args.target) args.target = a;
  }
  return args;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const args = parseCliArgs(process.argv.slice(2));
  if (args.help || !args.target) {
    console.log(
      'Usage: node extract-site-dna.mjs <project-dir> [--brand "Brand Name"] [--out-report ./legacy-audit-report.md] [--out-baseline ./v0-baseline.json]'
    );
    process.exit(args.help ? 0 : 1);
  }
  const { reportMd, baselineJson } = extractSiteDna(args.target, { brandName: args.brandName });
  if (args.outReport) {
    fs.mkdirSync(path.dirname(path.resolve(args.outReport)), { recursive: true });
    fs.writeFileSync(path.resolve(args.outReport), reportMd, 'utf8');
    console.log(`✓ Wrote diagnostic report: ${args.outReport}`);
  } else {
    console.log(reportMd);
  }
  if (args.outBaseline) {
    fs.mkdirSync(path.dirname(path.resolve(args.outBaseline)), { recursive: true });
    fs.writeFileSync(path.resolve(args.outBaseline), JSON.stringify(baselineJson, null, 2) + '\n', 'utf8');
    console.log(`✓ Wrote workbench V0 baseline: ${args.outBaseline}`);
  }
}
