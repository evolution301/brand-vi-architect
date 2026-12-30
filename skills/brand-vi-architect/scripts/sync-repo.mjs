#!/usr/bin/env node
/**
 * Brand VI Architect v8.0 — Single-Source Repository Synchronizer
 *
 * Keeps root SKILL.md and demo/index.html 100% synchronized from their canonical
 * sources inside skills/brand-vi-architect/ so dual entry points never drift.
 *
 * Usage:
 *   node skills/brand-vi-architect/scripts/sync-repo.mjs          # sync files
 *   node skills/brand-vi-architect/scripts/sync-repo.mjs --check  # verify in CI (exit 1 on drift)
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..', '..', '..');
const checkOnly = process.argv.includes('--check');

const srcSkill = path.join(repoRoot, 'skills', 'brand-vi-architect', 'SKILL.md');
const dstSkill = path.join(repoRoot, 'SKILL.md');
const srcHtml = path.join(repoRoot, 'skills', 'brand-vi-architect', 'templates', 'interactive-vi-workbench.html');
const dstHtml = path.join(repoRoot, 'demo', 'index.html');

function buildRootSkillContent(canonicalSkill) {
  return canonicalSkill
    .replace(/\]\(\.\/(references|templates|scripts)\//g, '](./skills/brand-vi-architect/$1/')
    .replace(/node \.\/scripts\//g, 'node ./skills/brand-vi-architect/scripts/');
}

const expectedSkill = buildRootSkillContent(fs.readFileSync(srcSkill, 'utf8'));
const expectedHtml = fs.readFileSync(srcHtml, 'utf8');

const pairs = [
  { label: 'SKILL.md', dest: dstSkill, expected: expectedSkill },
  { label: 'demo/index.html', dest: dstHtml, expected: expectedHtml }
];

let drifted = false;
for (const p of pairs) {
  const current = fs.existsSync(p.dest) ? fs.readFileSync(p.dest, 'utf8') : '';
  if (current !== p.expected) {
    if (checkOnly) {
      console.error(`DRIFT DETECTED: ${p.label} is out of sync with skills/brand-vi-architect/. Run sync-repo.mjs.`);
      drifted = true;
    } else {
      fs.mkdirSync(path.dirname(p.dest), { recursive: true });
      fs.writeFileSync(p.dest, p.expected, 'utf8');
      console.log(`✓ Synced ${p.label}`);
    }
  } else {
    console.log(`✓ Up to date: ${p.label}`);
  }
}

if (checkOnly && drifted) process.exit(1);
