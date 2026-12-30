#!/usr/bin/env node
/**
 * Brand VI Architect v7.0 — Zero-Dependency Automated Test Suite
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
  deriveBrandRamp,
  perceptualDistance
} from './lib/color-math.mjs';
import { PALETTES, resolveDesignSpec } from './lib/presets.mjs';
import { compileHandoff, buildTokensDtcg, upsertMarkedBlock } from './compile-handoff.mjs';
import { auditDtcgTokens, auditFileContent, runAudit } from './audit-vi.mjs';
import { extractSiteDna } from './extract-site-dna.mjs';

test('color-math: WCAG 2.2 contrast ratios and normalization', () => {
  assert.equal(normalizeHex('#abc'), '#AABBCC');
  assert.equal(normalizeHex('3d473c'), '#3D473C');
  assert.equal(normalizeHex('invalid'), null);
  assert.equal(contrastRatio('#000000', '#FFFFFF'), 21);
  assert.equal(wcagGrade(21), 'AAA');
  assert.equal(wcagGrade(4.6), 'AA');
  assert.equal(wcagGrade(3.2), 'AA-Large');
  assert.equal(wcagGrade(2.1), 'FAIL');
  assert.ok(perceptualDistance('#666666', '#6A6A6A') < 24);
  assert.ok(perceptualDistance('#0F766E', '#9C4D36') > 100);
});

test('presets: ALL 6 built-in palettes pass WCAG 2.2 AA in BOTH Light and Dark modes', () => {
  for (const [id, pal] of Object.entries(PALETTES)) {
    const spec = resolveDesignSpec({ brandName: `Test ${id}`, selectedKeys: { palette: id } });
    const dtcg = buildTokensDtcg(spec);
    const { issues, metrics } = auditDtcgTokens(dtcg, `${id}.dtcg.json`);
    assert.equal(
      issues.length,
      0,
      `Palette ${id} failed WCAG audit: ${issues.map(i => i.message).join('; ')}`
    );
    assert.ok(metrics.length >= 16, `Expected >=16 light+dark pairs for ${id}`);
  }
});

test('color-math: custom brand Hex ramp derives WCAG-compliant light & dark tokens', () => {
  for (const hex of ['#1E3A5F', '#0F766E', '#B45309', '#C026D3', '#F59E0B']) {
    const ramp = deriveBrandRamp(hex);
    assert.ok(ramp.metrics.fgOnBrand >= 4.5, `fgOnBrand failed for ${hex}: ${ramp.metrics.fgOnBrand}`);
    assert.ok(ramp.metrics.inkOnBg >= 7.0, `inkOnBg failed for ${hex}`);
    assert.ok(ramp.metrics.darkInkOnBg >= 7.0, `darkInkOnBg failed for ${hex}`);

    const spec = resolveDesignSpec({ brandName: 'Custom Brand', customBrandHex: hex });
    const dtcg = buildTokensDtcg(spec);
    const { issues } = auditDtcgTokens(dtcg, `custom-${hex}.dtcg.json`);
    assert.equal(issues.length, 0, `Custom hex ${hex} failed DTCG WCAG audit: ${issues.map(i => i.message).join('; ')}`);
  }
});

test('compile-handoff: generates all expected files cleanly and passes audit-vi', () => {
  const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'bva-compile-'));
  try {
    const handoff = {
      schema: 'brand-vi-architect/handoff-v3',
      brandName: 'KRONOS ATELIER',
      reviewer: 'Lead Architect',
      deadline: '2026-12-31',
      customBrandHex: '#254D32',
      themeMode: 'light',
      overallNote: 'No low-contrast gold text; keep strict 0px architectural edges.',
      selectedKeys: {
        palette: 'p1', font: 'f1', motif: 'm1', btn: 'b1', voice: 'v1',
        header: 'h1', hero: 'hr3', commercial: 'cm1', form: 'fm5',
        footer: 'ft1', post: 'ps1', p404: 'e4', ty: 'ty1', media: 'md1'
      },
      decisions: {
        mode: { value: 'new', label: 'Greenfield Brand Launch', note: '' },
        i18n: { value: 'rtl', label: 'Includes Arabic RTL mirroring', note: 'EN + ZH + AR' }
      },
      scopes: [
        { id: 'tokens', label: 'VI Tokens + DESIGN.md', files: 'DESIGN.md · tokens.css', checked: true, priority: 'P0' },
        { id: 'pdp', label: 'Commercial & PDP', files: 'pdp', checked: true, priority: 'P1' }
      ],
      panelVerdicts: {
        'p-palette': { st: 'ok', note: 'Approved custom green' }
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

    assert.equal(spec.brandSlug, 'kronos-atelier');
    assert.ok(fs.existsSync(path.join(tmpRoot, 'DESIGN.md')));
    assert.ok(fs.existsSync(path.join(tmpRoot, 'vi-system', 'BRAND_VI_SYSTEM.md')));
    assert.ok(fs.existsSync(path.join(tmpRoot, 'vi-system', 'pages', '_override-template.md')));
    assert.ok(fs.existsSync(path.join(tmpRoot, 'vi-system', 'tokens.dtcg.json')));
    assert.ok(fs.existsSync(path.join(tmpRoot, 'vi-system', 'tokens.css')));
    assert.ok(fs.existsSync(path.join(tmpRoot, 'vi-system', 'brand-book.html')));
    assert.ok(fs.existsSync(path.join(tmpRoot, 'vi-system', 'tailwind-theme.css')));
    assert.ok(fs.existsSync(path.join(tmpRoot, 'vi-system', 'wp-theme-tokens.json')));
    assert.ok(fs.existsSync(path.join(tmpRoot, '.agents', 'skills', 'kronos-atelier-vi-ui', 'SKILL.md')));
    assert.ok(fs.existsSync(path.join(tmpRoot, 'AGENTS.md')));
    assert.ok(fs.existsSync(path.join(tmpRoot, 'CLAUDE.md')));
    assert.ok(files.size >= 10);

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

    // Run audit-vi against generated vi-system directory (including brand-book.html!)
    const auditRes = runAudit(path.join(tmpRoot, 'vi-system'), {
      tokensPath: path.join(tmpRoot, 'vi-system', 'tokens.dtcg.json'),
      strict: true
    });
    assert.equal(auditRes.passed, true, `Generated vi-system failed strict audit: ${JSON.stringify(auditRes.issues)}`);
  } finally {
    fs.rmSync(tmpRoot, { recursive: true, force: true });
  }
});

test('audit-vi: catches web pitfalls, hidden+display clash, reduced motion, WP &&, and AI slop without false positives', () => {
  const badHtml = `<!doctype html>
<html><head><style>
  .card { transition: all 200ms ease; background: linear-gradient(135deg, #6366f1, #ec4899); }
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
