#!/usr/bin/env node
/**
 * doctor.mjs — Setup validator for myops.
 * Adapted from career-ops/doctor.mjs.
 *
 * Usage:
 *   node doctor.mjs          # human-readable checklist
 *   node doctor.mjs --json   # machine-readable for session-start check
 */

import { existsSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const JSON_OUT = process.argv.includes('--json');

const isTTY = process.stdout.isTTY;
const green = s => isTTY ? `\x1b[32m${s}\x1b[0m` : s;
const red = s => isTTY ? `\x1b[31m${s}\x1b[0m` : s;
const yellow = s => isTTY ? `\x1b[33m${s}\x1b[0m` : s;
const dim = s => isTTY ? `\x1b[2m${s}\x1b[0m` : s;

// Single source of truth — same list AGENTS.md documents.
const USER_LAYER_PREREQS = [
  {
    path: 'cv.md',
    fix: ['Create cv.md with your resume in markdown', 'Or paste your resume and say "format this as cv.md"'],
  },
  {
    path: 'config/profile.yml',
    fix: ['config/profile.yml is pre-populated — edit with your details if needed'],
  },
  {
    path: 'modes/_profile.md',
    fix: ['modes/_profile.md is pre-created — edit to customize archetypes and narrative'],
  },
  {
    path: 'templates/base.tex',
    fix: ['templates/base.tex is pre-created — paste your LaTeX preamble if you have a custom one'],
  },
];

function prereqPresent(path) {
  return existsSync(join(__dirname, ...path.split('/')));
}

function checkPrereq({ path, fix }) {
  if (prereqPresent(path)) return { pass: true, label: `${path} found` };
  return { pass: false, label: `${path} not found`, fix };
}

function checkNodeVersion() {
  const major = parseInt(process.versions.node.split('.')[0]);
  if (major >= 18) return { pass: true, label: `Node.js >= 18 (v${process.versions.node})` };
  return { pass: false, label: `Node.js < 18 (found v${process.versions.node})`, fix: ['Install Node.js 18+ from https://nodejs.org'] };
}

function checkAutoDir(name) {
  const dirPath = join(__dirname, name);
  if (existsSync(dirPath)) return { pass: true, label: `${name}/ directory ready` };
  try {
    mkdirSync(dirPath, { recursive: true });
    return { pass: true, label: `${name}/ directory ready (auto-created)` };
  } catch {
    return { pass: false, label: `${name}/ could not be created`, fix: [`Run: mkdir ${name}`] };
  }
}

function onboardingState() {
  const missing = USER_LAYER_PREREQS
    .filter(({ path }) => !prereqPresent(path))
    .map(({ path }) => path);
  return { onboardingNeeded: missing.length > 0, missing, warnings: [] };
}

if (JSON_OUT) {
  console.log(JSON.stringify(onboardingState()));
  process.exit(0);
}

console.log('\nmyops doctor');
console.log('============\n');

const checks = [
  checkNodeVersion(),
  ...USER_LAYER_PREREQS.map(checkPrereq),
  checkAutoDir('data'),
  checkAutoDir('reports'),
  checkAutoDir('output'),
];

let failures = 0;
for (const result of checks) {
  const fixes = Array.isArray(result.fix) ? result.fix : result.fix ? [result.fix] : [];
  if (result.pass) {
    console.log(`${green('✓')} ${result.label}`);
  } else {
    failures++;
    console.log(`${red('✗')} ${result.label}`);
    for (const hint of fixes) console.log(`  ${dim('→ ' + hint)}`);
  }
}

console.log('');
if (failures > 0) {
  console.log(`Result: ${failures} issue(s) found. Fix them and run \`node doctor.mjs\` again.`);
  process.exit(1);
} else {
  console.log('Result: All checks passed. Ready to tailor resumes!');
  console.log('Paste a job description to start the pipeline.');
  process.exit(0);
}
