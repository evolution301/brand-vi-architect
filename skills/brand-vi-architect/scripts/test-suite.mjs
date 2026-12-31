#!/usr/bin/env node
/**
 * Brand VI Architect v8.0 — Zero-Dependency Automated Test Suite
 * Runs with `node --test skills/brand-vi-architect/scripts/test-suite.mjs`
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import {
  normalizeHex,
  contrastRatio,
  wcagGrade,
  apcaContrast,
  hexToOklch,
  oklchToHex,
  oklabDeltaE,
  deriveBrandRamp,
  generateBrandPalettes,
  perceptualDistance
} from './lib/color-math.mjs';
import { TRADITIONAL_COLORS, findNearestTraditionalColor } from './lib/traditional-colors.mjs';
import { buildShanshuiSvg, buildBrandSealSvg } from './lib/shanshui-svg.mjs';
import { PALETTES, resolveDesignSpec } from './lib/presets.mjs';
import { compileHandoff, buildTokensDtcg, upsertMarkedBlock } from './compile-handoff.mjs';
import { buildPalettePack } from './generate-palettes.mjs';
import { auditDtcgTokens, auditFileContent, runAudit } from './audit-vi.mjs';
import { extractSiteDna } from './extract-site-dna.mjs';

test('color-math: WCAG 2.2, APCA, OKLCH round-trip & perceptual distance', () => {
  assert.equal(normalizeHex('#abc'), '#AABBCC');
  assert.equal(normalizeHex('3d473c'), '#3D473C');
  assert.equal(normalizeHex('invalid'), null);
  assert.equal(contrastRatio('#000000', '#FFFFFF'), 21);
  assert.equal(wcagGrade(21), 'AAA');
  assert.equal(wcagGrade(4.6), 'AA');
  assert.equal(wcagGrade(3.2), 'AA-Large');
  assert.equal(wcagGrade(2.1), 'FAIL');
  assert.ok(apcaContrast('#171918', '#FAF7F0') > 90, 'Dark ink on Xuan paper should exceed Lc 90');
  assert.ok(apcaContrast('#F4F0E6', '#121413') < -90, 'Light ink on night ink should be < -90');

  for (const hex of ['#1F544A', '#B83227', '#8A452C', '#1D3E63', '#FAF7F0']) {
    const lch = hexToOklch(hex);
    const back = oklchToHex(lch);
    assert.ok(oklabDeltaE(hex, back) < 0.015, `OKLCH round-trip drifted for ${hex} -> ${back}`);
  }
  assert.ok(perceptualDistance('#666666', '#6A6A6A') < 24);
  assert.ok(perceptualDistance('#0F766E', '#9C4D36') > 100);
});

test('traditional-colors: 46+ authentic pigments and OKLab nearest lookup', () => {
  assert.ok(TRADITIONAL_COLORS.length >= 44);
  assert.equal(findNearestTraditionalColor('#1F544A').nameZh, '石绿');
  assert.equal(findNearestTraditionalColor('#B83227').nameZh, '朱砂');
  assert.equal(findNearestTraditionalColor('#FAF7F0').nameZh, '宣纸白');
});

test('presets: ALL 12 built-in palettes (6 Oriental Shanshui + 6 Modern) pass WCAG 2.2 AA in BOTH Light & Dark', () => {
  const ids = Object.keys(PALETTES);
  assert.equal(ids.length, 12, 'Expected 12 built-in palettes (p1–p12)');
  for (const id of ids) {
    const spec = resolveDesignSpec({ brandName: `Test ${id}`, selectedKeys: { palette: id } });
    const dtcg = buildTokensDtcg(spec);
    const { issues, metrics } = auditDtcgTokens(dtcg, `${id}.dtcg.json`);
    assert.equal(
      issues.length,
      0,
      `Palette ${id} failed WCAG audit: ${issues.map(i => i.message).join('; ')}`
    );
    assert.ok(metrics.length >= 16, `Expected >=16 light+dark pairs for ${id}`);
    assert.ok(metrics.every(m => typeof m.apca === 'number'), `Expected APCA metrics on ${id}`);
  }
});

test('color-math: OKLCH custom ramp & non-colliding seed generator respect --avoid and pass WCAG', () => {
  for (const hex of ['#1E3A5F', '#0F766E', '#B45309', '#C026D3', '#F59E0B', '#1F544A']) {
    const ramp = deriveBrandRamp(hex, { surfaceTemp: 'xuan', harmony: 'shanshui' });
    assert.ok(ramp.metrics.fgOnBrand >= 4.5, `fgOnBrand failed for ${hex}: ${ramp.metrics.fgOnBrand}`);
    assert.ok(ramp.metrics.inkOnBg >= 7.0, `inkOnBg failed for ${hex}`);
    assert.ok(ramp.metrics.darkInkOnBg >= 7.0, `darkInkOnBg failed for ${hex}`);

    const spec = resolveDesignSpec({
      brandName: '云溪雅集',
      customBrandHex: hex,
      oklchOptions: { surfaceTemp: 'xuan', harmony: 'shanshui' }
    });
    const dtcg = buildTokensDtcg(spec);
    const { issues } = auditDtcgTokens(dtcg, `custom-${hex}.dtcg.json`);
    assert.equal(issues.length, 0, `Custom hex ${hex} failed DTCG WCAG audit: ${issues.map(i => i.message).join('; ')}`);
  }

  const avoid = ['#3D473C', '#0F766E', '#1E3A5F'];
  const packA = buildPalettePack({ seed: '云溪茶舍', style: 'oriental', avoidHexes: avoid });
  const packB = buildPalettePack({ seed: '青岚书院', style: 'oriental', avoidHexes: avoid });
  assert.equal(packA.palettes.length, 6);
  assert.notEqual(
    packA.palettes.map(p => p.light.brand).join(','),
    packB.palettes.map(p => p.light.brand).join(','),
    'Different brand seeds must produce distinct non-colliding palette sets'
  );

  for (const p of [...packA.palettes, ...generateBrandPalettes({ seed: 'Kronos', style: 'modern', avoidHexes: avoid })]) {
    assert.ok(p.metrics.fgOnBrand >= 4.5, `Generated ${p.short} failed CTA contrast`);
    for (const av of avoid) {
      assert.ok(oklabDeltaE(p.light.brand, av) >= 0.08, `Generated ${p.light.brand} collided too closely with avoided ${av}`);
    }
  }
});

test('shanshui-svg: deterministic procedural SVG mountains & carved brand chop seal', () => {
  const svg1 = buildShanshuiSvg({ seed: '云溪雅集', brandName: '云溪雅集' });
  const svg2 = buildShanshuiSvg({ seed: '云溪雅集', brandName: '云溪雅集' });
  const svg3 = buildShanshuiSvg({ seed: '青岚书院', brandName: '青岚书院' });
  assert.equal(svg1, svg2, 'Same seed must render identical SVG deterministically');
  assert.notEqual(svg1, svg3, 'Different brand seeds must render distinct Shanshui mountain silhouettes');
  assert.ok(svg1.includes('<svg') && svg1.includes('linearGradient'));

  const sealCn = buildBrandSealSvg({ brandName: '云溪雅集' });
  assert.ok(sealCn.includes('云') && sealCn.includes('溪') && sealCn.includes('雅') && sealCn.includes('集'));
  const sealEn = buildBrandSealSvg({ brandName: 'KRONOS' });
  assert.ok(sealEn.includes('>K<') && sealEn.includes('>R<'));
});

test('compile-handoff: compiles Oriental Shanshui handoff-v4 cleanly and passes strict audit-vi', () => {
  const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'bva-compile-v8-'));
  try {
    const handoff = {
      schema: 'brand-vi-architect/handoff-v4',
      brandName: '云溪雅集 Yunxi Atelier',
      reviewer: 'Lead Architect',
      deadline: '2026-12-31',
      customBrandHex: '#1F544A',
      accentEyeHex: '#B83227',
      oklchOptions: { chromaScale: 0.9, harmony: 'shanshui', surfaceTemp: 'xuan' },
      paperTexture: true,
      shanshuiSeed: '云溪雅集::7',
      themeMode: 'light',
      overallNote: '严禁廉价红配金渐变，保持宋韵宣纸留白与朱砂印眼克制比例。',
      selectedKeys: {
        palette: 'p8', font: 'f7', motif: 'm6', btn: 'b6', voice: 'v6',
        header: 'h1', hero: 'hr7', commercial: 'cm2', form: 'fm5',
        footer: 'ft1', post: 'ps1', p404: 'e4', ty: 'ty1', media: 'md1'
      },
      decisions: {
        mode: { value: 'new', label: 'Greenfield Brand Launch', note: '' },
        i18n: { value: 'rtl', label: 'Includes Arabic RTL mirroring', note: 'ZH + EN + AR' }
      },
      scopes: [
        { id: 'tokens', label: 'VI Tokens + DESIGN.md', files: 'DESIGN.md · tokens.css', checked: true, priority: 'P0' },
        { id: 'pdp', label: 'Commercial & PDP', files: 'pdp', checked: true, priority: 'P1' }
      ],
      panelVerdicts: {
        'p-palette': { st: 'ok', note: 'Approved Oriental blue-green Shanshui OKLCH' }
      }
    };

    const { spec, files } = compileHandoff(handoff, {
      rootDir: tmpRoot,
      outDir: path.join(tmpRoot, 'vi-system'),
      stack: 'all',
      syncAgents: true,
      syncClaude: true,
      write: true
    });

    assert.equal(spec.brandSlug, 'yunxi-atelier');
    assert.equal(spec.isOriental, true);
    assert.equal(spec.paperTexture, true);
    assert.ok(fs.existsSync(path.join(tmpRoot, 'DESIGN.md')));
    assert.ok(fs.existsSync(path.join(tmpRoot, 'vi-system', 'BRAND_VI_SYSTEM.md')));
    assert.ok(fs.existsSync(path.join(tmpRoot, 'vi-system', 'pages', '_override-template.md')));
    assert.ok(fs.existsSync(path.join(tmpRoot, 'vi-system', 'tokens.dtcg.json')));
    assert.ok(fs.existsSync(path.join(tmpRoot, 'vi-system', 'tokens.css')));
    assert.ok(fs.existsSync(path.join(tmpRoot, 'vi-system', 'brand-book.html')));
    assert.ok(fs.existsSync(path.join(tmpRoot, 'vi-system', 'tailwind-theme.css')));
    assert.ok(fs.existsSync(path.join(tmpRoot, 'vi-system', 'wp-theme-tokens.json')));
    assert.ok(fs.existsSync(path.join(tmpRoot, '.agents', 'skills', 'yunxi-atelier-vi-ui', 'SKILL.md')));
    assert.ok(fs.existsSync(path.join(tmpRoot, 'AGENTS.md')));
    assert.ok(fs.existsSync(path.join(tmpRoot, 'CLAUDE.md')));
    assert.ok(files.size >= 10);

    const bookHtml = fs.readFileSync(path.join(tmpRoot, 'vi-system', 'brand-book.html'), 'utf8');
    assert.ok(bookHtml.includes('data-paper="on"'), 'Frozen brand-book should reflect Xuan paper texture');
    assert.ok(bookHtml.includes('Procedural Shanshui Ink Landscape'), 'Oriental brand-book should embed procedural Shanshui cover');

    const designMd = fs.readFileSync(path.join(tmpRoot, 'DESIGN.md'), 'utf8');
    assert.ok(designMd.includes('APCA') && designMd.includes('--color-eye'), 'DESIGN.md should include APCA & seal eye token');

    // Verify idempotency of AGENTS.md marked block
    const agentsBefore = fs.readFileSync(path.join(tmpRoot, 'AGENTS.md'), 'utf8');
    compileHandoff(handoff, {
      rootDir: tmpRoot,
      outDir: path.join(tmpRoot, 'vi-system'),
      stack: 'all',
      syncAgents: true,
      write: true
    });
    const agentsAfter = fs.readFileSync(path.join(tmpRoot, 'AGENTS.md'), 'utf8');
    assert.equal(agentsBefore, agentsAfter, 'AGENTS.md sync block must be idempotent');

    // Strict audit against generated vi-system directory (including Oriental Shanshui brand-book.html!)
    const auditRes = runAudit(path.join(tmpRoot, 'vi-system'), {
      tokensPath: path.join(tmpRoot, 'vi-system', 'tokens.dtcg.json'),
      strict: true
    });
    assert.equal(auditRes.passed, true, `Generated vi-system failed strict audit: ${JSON.stringify(auditRes.issues)}`);
  } finally {
    fs.rmSync(tmpRoot, { recursive: true, force: true });
  }
});

test('compile-handoff: Modern non-Oriental handoff stays 100% free of Shanshui backgrounds, Xuan paper & colophons', () => {
  const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'bva-modern-'));
  try {
    const handoff = {
      schema: 'brand-vi-architect/handoff-v4',
      brandName: 'Kronos Industrial',
      selectedKeys: {
        palette: 'p3', font: 'f1', motif: 'm1', btn: 'b1', voice: 'v1',
        header: 'h1', hero: 'hr1', commercial: 'cm1', form: 'fm1',
        footer: 'ft1', post: 'ps1', p404: 'e1', ty: 'ty1', media: 'md1'
      }
    };
    const { spec } = compileHandoff(handoff, {
      rootDir: tmpRoot,
      outDir: path.join(tmpRoot, 'vi-system'),
      stack: 'css',
      syncAgents: false,
      write: true
    });
    assert.equal(spec.isOriental, false, 'Modern brand must NOT trigger isOriental');
    assert.equal(spec.paperTexture, false, 'Modern brand must NOT enable Xuan paper texture');

    const css = fs.readFileSync(path.join(tmpRoot, 'vi-system', 'tokens.css'), 'utf8');
    assert.ok(!css.includes('[data-paper="on"]'), 'Modern tokens.css must not inject Xuan paper noise');
    assert.ok(!css.includes('.vi-colophon'), 'Modern tokens.css must not inject Oriental colophon');

    const bookHtml = fs.readFileSync(path.join(tmpRoot, 'vi-system', 'brand-book.html'), 'utf8');
    assert.ok(bookHtml.includes('data-paper="off"'), 'Modern brand-book must set data-paper="off"');
    assert.ok(!bookHtml.includes('Procedural Shanshui Ink Landscape'), 'Modern brand-book must NOT inject Shanshui cover');
    assert.ok(!bookHtml.includes('宣纸纹'), 'Modern brand-book must NOT display Xuan paper button');

    const auditRes = runAudit(path.join(tmpRoot, 'vi-system'), {
      tokensPath: path.join(tmpRoot, 'vi-system', 'tokens.dtcg.json'),
      strict: true
    });
    assert.equal(auditRes.passed, true, `Modern vi-system failed strict audit: ${JSON.stringify(auditRes.issues)}`);
  } finally {
    fs.rmSync(tmpRoot, { recursive: true, force: true });
  }
});

test('audit-vi: catches web pitfalls, AI neon slop, Eastern red+gold cliché, WP && without false positives', () => {
  const badHtml = `<!doctype html>
<html><head><style>
  .card { transition: all 200ms ease; background: linear-gradient(135deg, #6366f1, #ec4899); }
  .guofeng-bad { background: linear-gradient(90deg, #FF0000, #FFD700); }
  .a { border-radius: 3px; } .b { border-radius: 5px; } .c { border-radius: 7px; }
  .d { border-radius: 9px; } .e { border-radius: 11px; } .f { border-radius: 13px; }
</style></head>
<body>
  <details><summary><h3>Bad Heading</h3></summary></details>
  <dialog role="dialog" aria-modal="true"></dialog>
  <div id="step2" hidden style="display:grid;">Visible by mistake!</div>
  <div role="tabpanel" hidden="until-found">Tab</div>
  <script>if (a && b) console.log(1);</script>
</body></html>`;

  const issues = auditFileContent(badHtml, 'bad.html', { wordpress: true });
  const rules = new Set(issues.map(i => i.rule));
  assert.ok(rules.has('NO_TRANSITION_ALL'));
  assert.ok(rules.has('SUMMARY_NESTED_HEADING'));
  assert.ok(rules.has('DIALOG_REDUNDANT_ARIA'));
  assert.ok(rules.has('HIDDEN_INLINE_DISPLAY_CLASH'));
  assert.ok(rules.has('UNTIL_FOUND_POINTER_GUARD'));
  assert.ok(rules.has('MISSING_REDUCED_MOTION'));
  assert.ok(rules.has('MISSING_INLINE_FAVICON'));
  assert.ok(rules.has('ANTI_SLOP_NEON_GRADIENT'));
  assert.ok(rules.has('ANTI_SLOP_CHINESE_CLICHE'));
  assert.ok(rules.has('ANTI_SLOP_RADIUS_CHAOS'));
  assert.ok(rules.has('WP_BARE_AMPERSAND'));

  const validSummaryHtml = `<!doctype html><html><head><link rel="icon" href="data:image/svg+xml,x"></head><body><details><summary>Valid FAQ?</summary><p>Yes</p></details><h2>Later Section Heading</h2></body></html>`;
  const cleanIssues = auditFileContent(validSummaryHtml, 'clean.html');
  assert.equal(cleanIssues.length, 0, `Valid summary should not trigger false positive: ${JSON.stringify(cleanIssues)}`);
});

test('extract-site-dna: detects legacy color clusters, font fragmentation, and emits V0 baseline', () => {
  const tmpSite = fs.mkdtempSync(path.join(os.tmpdir(), 'bva-legacy-'));
  try {
    fs.writeFileSync(
      path.join(tmpSite, 'legacy.css'),
      `
      body { color: #333333; font-family: Arial, sans-serif; }
      .a { color: #353535; background: #1E3A5F; border-radius: 4px; font-family: Roboto, sans-serif; }
      .b { color: #383838; border-color: #1E3A5F; border-radius: 8px; font-family: Georgia, serif; }
      .c { color: #1E3A5F; border-radius: 12px; font-family: 'Open Sans', sans-serif; }
      .d { border-radius: 6px; } .e { border-radius: 10px; }
      `,
      'utf8'
    );
    fs.writeFileSync(path.join(tmpSite, 'brand-logo.svg'), '<svg></svg>', 'utf8');

    const { reportMd, baselineJson, stats } = extractSiteDna(tmpSite, { brandName: 'Legacy Corp' });
    assert.equal(stats.candidatePrimary, '#1E3A5F');
    assert.ok(stats.duplicateClusters.length >= 1, 'Should cluster #333/#353535/#383838');
    assert.ok(stats.conflicts.some(c => c.includes('Font fragmentation')));
    assert.equal(baselineJson.customBrandHex, '#1E3A5F');
    assert.equal(baselineJson.brandName, 'Legacy Corp');
    assert.ok(reportMd.includes('Legacy Visual Asset & Conflict Diagnostic Report'));
  } finally {
    fs.rmSync(tmpSite, { recursive: true, force: true });
  }
});

test('upsertMarkedBlock preserves surrounding content cleanly', () => {
  const initial = '# Project Rules\n\nKeep tests green.\n';
  const block1 = '<!-- BRAND-VI-ARCHITECT:START -->\nV1\n<!-- BRAND-VI-ARCHITECT:END -->';
  const block2 = '<!-- BRAND-VI-ARCHITECT:START -->\nV2\n<!-- BRAND-VI-ARCHITECT:END -->';
  const inserted = upsertMarkedBlock(initial, block1);
  assert.ok(inserted.includes('Keep tests green.'));
  assert.ok(inserted.includes('V1'));
  const updated = upsertMarkedBlock(inserted, block2);
  assert.ok(updated.includes('Keep tests green.'));
  assert.ok(!updated.includes('V1'));
  assert.ok(updated.includes('V2'));
});
