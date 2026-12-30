#!/usr/bin/env node
/**
 * Brand VI Architect v7.0 — Deterministic VI Audit Gate & Anti-Slop Scanner
 *
 * Zero-dependency, zero-LLM static auditor enforcing:
 *   1. Real WCAG 2.2 AA/AAA contrast measurements on W3C DTCG tokens (Light + Dark)
 *   2. Modern Web Pitfall Guards (transition:all, <summary> headings, <dialog> ARIA,
 *      hidden+inline-display clash, hidden="until-found" guard, prefers-reduced-motion,
 *      inline favicon, optional WordPress bare && check)
 *   3. Anti-Slop Detection (neon AI gradients, border-radius chaos, token drift)
 *
 * Usage:
 *   node audit-vi.mjs <file-or-dir> [--tokens <tokens.dtcg.json>] [--wordpress] [--strict] [--format text|json]
 */

import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { contrastRatio, wcagGrade, apcaContrast, apcaGrade, normalizeHex } from './lib/color-math.mjs';

const IGNORE_DIRS = new Set(['node_modules', '.git', '.next', 'dist', 'build', '_backup_pre_vi']);
const SCAN_EXTS = new Set(['.html', '.htm', '.css', '.scss', '.jsx', '.tsx', '.vue', '.php']);
const AI_SLOP_NEON_HEXES = new Set([
  '#6366F1', '#8B5CF6', '#A855F7', '#9333EA', '#7C3AED',
  '#EC4899', '#D946EF', '#06B6D4', '#38BDF8', '#4F46E5'
]);
const CLICHE_RED_HEXES = new Set(['#FF0000', '#EE0000', '#DC2626', '#E11D48', '#D90000', '#FF1E1E']);
const CLICHE_GOLD_HEXES = new Set(['#FFD700', '#FFFF00', '#FACC15', '#FFE600', '#FFC700']);

function walkFiles(targetPath) {
  const stat = fs.statSync(targetPath);
  if (stat.isFile()) return [targetPath];
  const out = [];
  for (const entry of fs.readdirSync(targetPath, { withFileTypes: true })) {
    if (IGNORE_DIRS.has(entry.name)) continue;
    const full = path.join(targetPath, entry.name);
    if (entry.isDirectory()) out.push(...walkFiles(full));
    else if (SCAN_EXTS.has(path.extname(entry.name).toLowerCase()) || entry.name.endsWith('.dtcg.json')) {
      out.push(full);
    }
  }
  return out;
}

function getLineNumber(content, index) {
  return content.slice(0, index).split('\n').length;
}

export function resolveDtcgAlias(dtcg, val, depth = 0) {
  if (typeof val !== 'string' || depth > 8) return val;
  const match = val.match(/^\{([^}]+)\}$/);
  if (!match) return val;
  const parts = match[1].split('.');
  let node = dtcg;
  for (const part of parts) {
    if (node && typeof node === 'object' && part in node) node = node[part];
    else return null;
  }
  if (node && typeof node === 'object' && '$value' in node) {
    return resolveDtcgAlias(dtcg, node.$value, depth + 1);
  }
  return typeof node === 'string' ? node : null;
}

export function collectDtcgHexWhitelist(dtcg) {
  const set = new Set(['#FFFFFF', '#000000', '#111111', '#141514', '#FAF7F0']);
  function visit(node) {
    if (!node || typeof node !== 'object') return;
    if ('$value' in node && typeof node.$value === 'string') {
      const resolved = resolveDtcgAlias(dtcg, node.$value);
      const hex = normalizeHex(resolved || '');
      if (hex) set.add(hex);
      return;
    }
    for (const v of Object.values(node)) visit(v);
  }
  visit(dtcg);
  return set;
}

export function auditDtcgTokens(dtcg, fileLabel = 'tokens.dtcg.json') {
  const issues = [];
  const metrics = [];

  for (const mode of ['light', 'dark']) {
    const sem = dtcg?.semantic?.[mode];
    if (!sem) continue;

    const get = key => resolveDtcgAlias(dtcg, sem[key]?.$value);
    const pairs = [
      { label: `${mode}: textPrimary on background`, fg: get('textPrimary'), bg: get('background'), min: 4.5 },
      { label: `${mode}: textBody on background`, fg: get('textBody'), bg: get('background'), min: 4.5 },
      { label: `${mode}: textMuted on background`, fg: get('textMuted'), bg: get('background'), min: 4.5 },
      { label: `${mode}: onAccent on accent`, fg: get('onAccent'), bg: get('accent'), min: 4.5 },
      { label: `${mode}: statusSuccessText on statusSuccessBg`, fg: get('statusSuccessText'), bg: get('statusSuccessBg'), min: 4.5 },
      { label: `${mode}: statusWarningText on statusWarningBg`, fg: get('statusWarningText'), bg: get('statusWarningBg'), min: 4.5 },
      { label: `${mode}: statusErrorText on statusErrorBg`, fg: get('statusErrorText'), bg: get('statusErrorBg'), min: 4.5 },
      { label: `${mode}: statusInfoText on statusInfoBg`, fg: get('statusInfoText'), bg: get('statusInfoBg'), min: 4.5 }
    ];

    for (const p of pairs) {
      if (!p.fg || !p.bg) {
        issues.push({
          severity: 'error',
          rule: 'DTCG_UNRESOLVED_TOKEN',
          file: fileLabel,
          line: 1,
          message: `Missing or unresolved token in pair "${p.label}"`
        });
        continue;
      }
      const ratio = contrastRatio(p.fg, p.bg);
      const grade = wcagGrade(ratio);
      const apca = apcaContrast(p.fg, p.bg);
      metrics.push({ pair: p.label, fg: p.fg, bg: p.bg, ratio, grade, apca, apcaLabel: apcaGrade(apca) });
      if (ratio == null || ratio < p.min) {
        issues.push({
          severity: 'error',
          rule: 'WCAG_CONTRAST_FAIL',
          file: fileLabel,
          line: 1,
          message: `Contrast failure on ${p.label}: ${p.fg} on ${p.bg} = ${ratio}:1 (minimum ${p.min}:1 required)`
        });
      }
    }
  }

  return { issues, metrics };
}

export function auditFileContent(content, filePath, options = {}) {
  const issues = [];
  const ext = path.extname(filePath).toLowerCase();
  const isHtml = ext === '.html' || ext === '.htm' || ext === '.php';
  const isCss = ext === '.css' || ext === '.scss';
  const isFullHtmlDoc = isHtml && /<!doctype\s+html/i.test(content);

  // Strip <script> and <pre> documentation blocks (preserving line numbers) when checking HTML/CSS visual rules
  const withoutScripts = content
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, m => m.replace(/[^\n]/g, ' '))
    .replace(/<pre\b[^>]*>[\s\S]*?<\/pre>/gi, m => m.replace(/[^\n]/g, ' '));

  // 1. transition: all prohibition
  const transAllRe = /\btransition(?:-property)?\s*:\s*all\b/gi;
  let m;
  while ((m = transAllRe.exec(withoutScripts)) !== null) {
    issues.push({
      severity: 'error',
      rule: 'NO_TRANSITION_ALL',
      file: filePath,
      line: getLineNumber(content, m.index),
      message: 'Avoid "transition: all"; list explicit properties (e.g., background-color, border-color, color, transform).'
    });
  }

  // 2. <summary> must not contain <h1>-<h6> (strictly scoped before </summary>)
  if (isHtml || ext === '.jsx' || ext === '.tsx' || ext === '.vue') {
    const summaryHeadingRe = /<summary\b[^>]*>(?:(?!<\/summary>)[\s\S])*?<h[1-6]\b/gi;
    while ((m = summaryHeadingRe.exec(withoutScripts)) !== null) {
      issues.push({
        severity: 'error',
        rule: 'SUMMARY_NESTED_HEADING',
        file: filePath,
        line: getLineNumber(content, m.index),
        message: 'Do not nest <h1>-<h6> inside <summary>; screen readers expose <summary> as a button and flatten heading semantics.'
      });
    }

    // 3. Native <dialog> must not carry redundant role="dialog" or aria-modal="true"
    const dialogAriaRe = /<dialog\b[^>]*\b(role=["']dialog["']|aria-modal=["']true["'])/gi;
    while ((m = dialogAriaRe.exec(withoutScripts)) !== null) {
      issues.push({
        severity: 'error',
        rule: 'DIALOG_REDUNDANT_ARIA',
        file: filePath,
        line: getLineNumber(content, m.index),
        message: 'Native <dialog> already exposes dialog semantics; remove redundant role="dialog" or aria-modal="true".'
      });
    }

    // 4. [hidden] attribute overridden by inline style="display:..." without global [hidden] guard
    const hasGlobalHiddenGuard = /\[hidden\]\s*\{[^}]*display\s*:\s*none\s*!important/i.test(withoutScripts);
    if (!hasGlobalHiddenGuard) {
      const hiddenInlineRe = /<[a-z0-9-]+\b[^>]*\bhidden(?:\s|=|>|\/)[^>]*style=["'][^"']*\bdisplay\s*:/gi;
      while ((m = hiddenInlineRe.exec(withoutScripts)) !== null) {
        issues.push({
          severity: 'error',
          rule: 'HIDDEN_INLINE_DISPLAY_CLASH',
          file: filePath,
          line: getLineNumber(content, m.index),
          message: 'Element uses `hidden` with inline `style="display:..."` without a `[hidden] { display: none !important; }` rule — element will stay visible.'
        });
      }
    }

    // 5. hidden="until-found" tabpanel click interception guard
    if (/hidden=["']until-found["']/i.test(withoutScripts)) {
      const hasPointerNoneGuard = /\[hidden\][^{]*\{[^}]*pointer-events\s*:\s*none/i.test(withoutScripts);
      if (!hasPointerNoneGuard) {
        issues.push({
          severity: 'error',
          rule: 'UNTIL_FOUND_POINTER_GUARD',
          file: filePath,
          line: 1,
          message: 'Detected `hidden="until-found"` without `[role="tabpanel"][hidden] { pointer-events: none; z-index: 0; }` click-interception guard.'
        });
      }
    }
  }

  // 6. Reduced-motion media query required when transitions/animations exist in standalone HTML or CSS
  if (isFullHtmlDoc || isCss) {
    const hasMotion = /\btransition\s*:|@keyframes\b/i.test(withoutScripts);
    const hasReducedMotion = /prefers-reduced-motion\s*:\s*reduce/i.test(withoutScripts);
    if (hasMotion && !hasReducedMotion) {
      issues.push({
        severity: 'error',
        rule: 'MISSING_REDUCED_MOTION',
        file: filePath,
        line: 1,
        message: 'Animations/transitions found without `@media (prefers-reduced-motion: reduce)` fallback.'
      });
    }
  }

  // 7. Standalone HTML must embed a favicon to avoid /favicon.ico 404 console error
  if (isFullHtmlDoc && !/<link\b[^>]*rel=["'][^"']*icon[^"']*["']/i.test(withoutScripts)) {
    issues.push({
      severity: 'warning',
      rule: 'MISSING_INLINE_FAVICON',
      file: filePath,
      line: 1,
      message: 'Standalone HTML lacks `<link rel="icon" ...>` — browsers will log a `/favicon.ico` 404 console error.'
    });
  }

  // 8. Anti-Slop: classic AI purple/cyan/pink neon gradients & cliché red+gold Chinese gradients
  const gradRe = /(?:linear|radial|conic)-gradient\(([^)]+)\)/gi;
  while ((m = gradRe.exec(withoutScripts)) !== null) {
    const hexes = (m[1].match(/#[0-9a-fA-F]{3,6}\b/g) || []).map(h => normalizeHex(h)).filter(Boolean);
    const neonHits = hexes.filter(h => AI_SLOP_NEON_HEXES.has(h));
    if (neonHits.length > 0) {
      issues.push({
        severity: 'warning',
        rule: 'ANTI_SLOP_NEON_GRADIENT',
        file: filePath,
        line: getLineNumber(content, m.index),
        message: `Detected cliché AI neon gradient stop (${neonHits.join(', ')}); use restrained brand tokens instead.`
      });
    }
    const hasRed = hexes.some(h => CLICHE_RED_HEXES.has(h));
    const hasGold = hexes.some(h => CLICHE_GOLD_HEXES.has(h));
    if (hasRed && hasGold) {
      issues.push({
        severity: 'warning',
        rule: 'ANTI_SLOP_CHINESE_CLICHE',
        file: filePath,
        line: getLineNumber(content, m.index),
        message: 'Detected gaudy red+gold cliché gradient; authentic Oriental VI uses Xuan paper negative space, five-shade ink, and <=2% mineral vermilion seal accents.'
      });
    }
  }

  // 9. Anti-Slop: chaotic hardcoded border-radius proliferation (excluding 0, 50%, 999px, var())
  if (isCss || isFullHtmlDoc) {
    const radRe = /border-radius\s*:\s*([^;}{]+)/gi;
    const distinctRadii = new Set();
    while ((m = radRe.exec(withoutScripts)) !== null) {
      const val = m[1].trim().toLowerCase();
      if (!val || val.includes('var(') || val === '0' || val === '0px' || val === '50%' || val === '999px' || val === '9999px' || val === 'inherit') {
        continue;
      }
      distinctRadii.add(val);
    }
    if (distinctRadii.size >= 6) {
      issues.push({
        severity: 'warning',
        rule: 'ANTI_SLOP_RADIUS_CHAOS',
        file: filePath,
        line: 1,
        message: `Found ${distinctRadii.size} distinct hardcoded border-radius values (${Array.from(distinctRadii).slice(0, 6).join(', ')}); lock to 2–3 token radii.`
      });
    }
  }

  // 10. Optional WordPress inline script bare && guard
  if (options.wordpress && isHtml) {
    const scriptRe = /<script\b[^>]*>([\s\S]*?)<\/script>/gi;
    while ((m = scriptRe.exec(content)) !== null) {
      const ampIdx = m[1].indexOf('&&');
      if (ampIdx !== -1) {
        issues.push({
          severity: 'error',
          rule: 'WP_BARE_AMPERSAND',
          file: filePath,
          line: getLineNumber(content, m.index + ampIdx),
          message: 'Bare `&&` inside inline <script> can be corrupted to `&#038;&#038;` by WordPress `wptexturize`; use nested `if` blocks.'
        });
      }
    }
  }

  // 11. Optional Token Drift check when a DTCG whitelist is provided
  if (options.whitelist && options.whitelist.size > 0 && !path.basename(filePath).includes('tokens')) {
    const hexRe = /#[0-9a-fA-F]{6}\b/g;
    const drifted = new Set();
    while ((m = hexRe.exec(withoutScripts)) !== null) {
      const hex = normalizeHex(m[0]);
      if (hex && !options.whitelist.has(hex)) drifted.add(hex);
    }
    if (drifted.size > 0) {
      issues.push({
        severity: 'warning',
        rule: 'TOKEN_DRIFT_HEX',
        file: filePath,
        line: 1,
        message: `Found ${drifted.size} hardcoded hex color(s) outside locked DTCG tokens: ${Array.from(drifted).slice(0, 8).join(', ')}`
      });
    }
  }

  return issues;
}

export function runAudit(targetPath, options = {}) {
  const absTarget = path.resolve(targetPath);
  const files = walkFiles(absTarget);
  const issues = [];
  const contrastMetrics = [];
  let whitelist = null;

  if (options.tokensPath) {
    const dtcg = JSON.parse(fs.readFileSync(path.resolve(options.tokensPath), 'utf8'));
    const res = auditDtcgTokens(dtcg, path.relative(process.cwd(), path.resolve(options.tokensPath)));
    issues.push(...res.issues);
    contrastMetrics.push(...res.metrics);
    whitelist = collectDtcgHexWhitelist(dtcg);
  }

  for (const fp of files) {
    const rel = path.relative(process.cwd(), fp) || path.basename(fp);
    if (fp.endsWith('.dtcg.json')) {
      if (!options.tokensPath || path.resolve(options.tokensPath) !== fp) {
        const dtcg = JSON.parse(fs.readFileSync(fp, 'utf8'));
        const res = auditDtcgTokens(dtcg, rel);
        issues.push(...res.issues);
        contrastMetrics.push(...res.metrics);
      }
      continue;
    }
    const content = fs.readFileSync(fp, 'utf8');
    issues.push(...auditFileContent(content, rel, { wordpress: options.wordpress, whitelist }));
  }

  const errors = issues.filter(i => i.severity === 'error');
  const warnings = issues.filter(i => i.severity === 'warning');
  const passed = options.strict ? errors.length === 0 && warnings.length === 0 : errors.length === 0;

  return {
    passed,
    scannedFiles: files.length,
    errorCount: errors.length,
    warningCount: warnings.length,
    contrastMetrics,
    issues
  };
}

function parseCliArgs(argv) {
  const args = { target: '', tokensPath: '', wordpress: false, strict: false, format: 'text' };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--tokens' && argv[i + 1]) args.tokensPath = argv[++i];
    else if (a === '--wordpress') args.wordpress = true;
    else if (a === '--strict') args.strict = true;
    else if (a === '--format' && argv[i + 1]) args.format = argv[++i];
    else if (a === '--help' || a === '-h') args.help = true;
    else if (!a.startsWith('--') && !args.target) args.target = a;
  }
  return args;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const args = parseCliArgs(process.argv.slice(2));
  if (args.help || !args.target) {
    console.log(
      'Usage: node audit-vi.mjs <file-or-dir> [--tokens <tokens.dtcg.json>] [--wordpress] [--strict] [--format text|json]'
    );
    process.exit(args.help ? 0 : 1);
  }
  const report = runAudit(args.target, args);
  if (args.format === 'json') {
    console.log(JSON.stringify(report, null, 2));
  } else {
    console.log(`\nBrand VI Architect v8.0 — Audit Gate (${report.scannedFiles} file(s) scanned)`);
    if (report.contrastMetrics.length > 0) {
      console.log('\nWCAG 2.2 + APCA Contrast Measurements:');
      for (const m of report.contrastMetrics) {
        console.log(`  [${m.grade.padEnd(8)}] ${m.pair}: ${m.fg} on ${m.bg} (${m.ratio}:1 · ${m.apcaLabel})`);
      }
    }
    if (report.issues.length > 0) {
      console.log('\nFindings:');
      for (const i of report.issues) {
        const tag = i.severity === 'error' ? 'ERROR' : 'WARN ';
        console.log(`  [${tag}] ${i.rule} (${i.file}:${i.line}) — ${i.message}`);
      }
    }
    console.log(
      `\nResult: ${report.passed ? 'PASS' : 'FAIL'} (${report.errorCount} error(s), ${report.warningCount} warning(s))`
    );
  }
  process.exit(report.passed ? 0 : 1);
}
