#!/usr/bin/env node
/**
 * merge-tracker.mjs — Merge tracker additions into data/applications.md
 * Adapted from career-ops/merge-tracker.mjs for myops.
 *
 * TSV columns (8):
 * {###}\t{YYYY-MM-DD}\t{company}\t{role}\t{score}\t{variant}\t{status}\t{report_link}
 *
 * Run: node merge-tracker.mjs [--dry-run]
 */

import { readFileSync, writeFileSync, readdirSync, mkdirSync, renameSync, existsSync, rmSync, statSync, realpathSync } from 'fs';
import { join, basename, dirname, resolve, relative, isAbsolute, sep } from 'path';
import { fileURLToPath } from 'url';
import { createHash, randomUUID } from 'crypto';
import { tmpdir } from 'os';

const MYOPS_DIR = dirname(fileURLToPath(import.meta.url));
const APPS_FILE = join(MYOPS_DIR, 'data', 'applications.md');
const TRACKER_DIR = join(MYOPS_DIR, 'data');
const ADDITIONS_DIR = join(MYOPS_DIR, 'data', 'tracker-additions');
const MERGED_DIR = join(ADDITIONS_DIR, 'merged');
const DRY_RUN = process.argv.includes('--dry-run');

const trackerLockKey = createHash('sha256').update(APPS_FILE).digest('hex').slice(0, 16);
const tmpRoot = realpathSync(tmpdir());
const TRACKER_LOCK_DIR = join(tmpRoot, `myops-merge-tracker-${trackerLockKey}.lock`);

mkdirSync(TRACKER_DIR, { recursive: true });
mkdirSync(ADDITIONS_DIR, { recursive: true });

function sleep(ms) {
  return new Promise(r => setTimeout(r, ms));
}

function processIsAlive(pid) {
  if (!Number.isInteger(pid) || pid <= 0) return false;
  try { process.kill(pid, 0); return true; } catch (err) { return err?.code === 'EPERM'; }
}

function readLockOwner(lockDir) {
  try { return JSON.parse(readFileSync(join(lockDir, 'owner.json'), 'utf-8')); } catch { return null; }
}

function lockCanRecover(lockDir, staleMs) {
  const owner = readLockOwner(lockDir);
  if (owner?.pid) return !processIsAlive(owner.pid);
  try { return Date.now() - statSync(lockDir).mtimeMs > staleMs; } catch { return true; }
}

async function acquireLock() {
  const timeoutMs = 60_000, retryMs = 75, staleMs = 10 * 60_000;
  const recoverGuardDir = `${TRACKER_LOCK_DIR}.recover`;
  const token = randomUUID();
  const startedAt = Date.now();
  let staleRecovered = false;

  while (Date.now() - startedAt < timeoutMs) {
    try {
      mkdirSync(TRACKER_LOCK_DIR);
      writeFileSync(join(TRACKER_LOCK_DIR, 'owner.json'), JSON.stringify({ pid: process.pid, token }));
      let released = false;
      return {
        release() {
          if (released) return;
          released = true;
          const owner = readLockOwner(TRACKER_LOCK_DIR);
          if (owner?.token === token) rmSync(TRACKER_LOCK_DIR, { recursive: true, force: true });
        }
      };
    } catch (err) {
      if (err?.code !== 'EEXIST') throw err;
      let hasGuard = false;
      try { mkdirSync(recoverGuardDir); hasGuard = true; } catch {}
      if (hasGuard) {
        try {
          if (lockCanRecover(TRACKER_LOCK_DIR, staleMs)) { rmSync(TRACKER_LOCK_DIR, { recursive: true, force: true }); staleRecovered = true; continue; }
        } finally { rmSync(recoverGuardDir, { recursive: true, force: true }); }
      }
      await sleep(retryMs);
    }
  }
  throw new Error(`Timed out waiting for merge lock`);
}

function writeFileAtomic(path, content) {
  const tmpPath = join(dirname(path), `.${basename(path)}.${process.pid}.${Date.now()}.tmp`);
  try { writeFileSync(tmpPath, content); renameSync(tmpPath, path); }
  catch (err) { rmSync(tmpPath, { force: true }); throw err; }
}

function parseScore(s) {
  const m = s.replace(/\*\*/g, '').match(/([\d.]+)/);
  return m ? parseFloat(m[1]) : 0;
}

function normalizeCompany(name) {
  return name.toLowerCase().replace(/[^a-z0-9]/g, '');
}

function extractReportNum(reportStr) {
  const m = reportStr.match(/\[(\d+)\]/);
  return m ? parseInt(m[1]) : null;
}

function parseAppLine(line) {
  const parts = line.split('|').map(s => s.trim());
  if (parts.length < 9) return null;
  const num = parseInt(parts[1]);
  if (isNaN(num) || num === 0) return null;
  return {
    num,
    date: parts[2],
    company: parts[3],
    role: parts[4],
    score: parts[5],
    variant: parts[6],
    status: parts[7],
    report: parts[8],
    raw: line,
  };
}

function buildRow(o) {
  return `| ${o.num} | ${o.date} | ${o.company} | ${o.role} | ${o.score} | ${o.variant} | ${o.status} | ${o.report} |`;
}

function normalizeReportLink(link) {
  // TSV carries root-relative reports/... link. Tracker is at data/applications.md.
  // Rewrite to ../reports/... so it resolves from the tracker's directory.
  return link.replace(/\(reports\//g, '(../reports/');
}

function parseTsv(content, filename) {
  content = content.trim();
  if (!content) return null;
  const parts = content.split('\t');
  if (parts.length < 8) {
    console.warn(`⚠️  Skipping malformed TSV ${filename}: ${parts.length} fields (need 8)`);
    return null;
  }
  const num = parseInt(parts[0]);
  if (isNaN(num) || num === 0) {
    console.warn(`⚠️  Skipping ${filename}: invalid entry number`);
    return null;
  }
  return {
    num,
    date: parts[1].trim(),
    company: parts[2].trim(),
    role: parts[3].trim(),
    score: parts[4].trim(),
    variant: parts[5].trim(),
    status: parts[6].trim() || 'Tailored',
    report: normalizeReportLink(parts[7].trim()),
  };
}

const lock = await acquireLock();
process.once('exit', () => lock.release());

if (!existsSync(APPS_FILE)) {
  console.log('No data/applications.md found. Nothing to merge into.');
  process.exit(0);
}

const appContent = readFileSync(APPS_FILE, 'utf-8');
const appLines = appContent.split('\n');
const existingApps = [];
let maxNum = 0;

for (const line of appLines) {
  if (line.startsWith('|') && !line.includes('---') && !line.includes('Company')) {
    const app = parseAppLine(line);
    if (app) {
      existingApps.push(app);
      if (app.num > maxNum) maxNum = app.num;
    }
  }
}

console.log(`📊 Existing: ${existingApps.length} entries, max #${maxNum}`);

if (!existsSync(ADDITIONS_DIR)) {
  console.log('No tracker-additions directory found.');
  process.exit(0);
}

const tsvFiles = readdirSync(ADDITIONS_DIR).filter(f => f.endsWith('.tsv'));
if (tsvFiles.length === 0) {
  console.log('✅ No pending additions to merge.');
  process.exit(0);
}

tsvFiles.sort((a, b) => (parseInt(a) || 0) - (parseInt(b) || 0));
console.log(`📥 Found ${tsvFiles.length} pending additions`);

let added = 0, updated = 0, skipped = 0;
const newLines = [];

for (const file of tsvFiles) {
  const content = readFileSync(join(ADDITIONS_DIR, file), 'utf-8').trim();
  const addition = parseTsv(content, file);
  if (!addition) { skipped++; continue; }

  const reportNum = extractReportNum(addition.report);
  const normCo = normalizeCompany(addition.company);
  let duplicate = null;

  if (reportNum) {
    duplicate = existingApps.find(app => {
      return extractReportNum(app.report) === reportNum && normalizeCompany(app.company) === normCo;
    });
  }
  if (!duplicate) {
    duplicate = existingApps.find(app => app.num === addition.num && normalizeCompany(app.company) === normCo);
  }
  if (!duplicate) {
    duplicate = existingApps.find(app => normalizeCompany(app.company) === normCo && app.role.toLowerCase() === addition.role.toLowerCase());
  }

  if (duplicate) {
    const newScore = parseScore(addition.score);
    const oldScore = parseScore(duplicate.score);
    if (newScore > oldScore) {
      console.log(`🔄 Update: #${duplicate.num} ${addition.company} — ${addition.role} (${oldScore}→${newScore})`);
      const lineIdx = appLines.indexOf(duplicate.raw);
      if (lineIdx >= 0) {
        appLines[lineIdx] = buildRow({ ...duplicate, score: addition.score, variant: addition.variant, report: addition.report });
        updated++;
      }
    } else {
      console.log(`⏭️  Skip: ${addition.company} — ${addition.role} (existing ${oldScore} >= new ${newScore})`);
      skipped++;
    }
  } else {
    const entryNum = addition.num > maxNum ? addition.num : ++maxNum;
    if (addition.num > maxNum) maxNum = addition.num;
    const newLine = buildRow({ num: entryNum, date: addition.date, company: addition.company, role: addition.role, score: addition.score, variant: addition.variant, status: addition.status, report: addition.report });
    newLines.push(newLine);
    added++;
    console.log(`➕ Add #${entryNum}: ${addition.company} — ${addition.role} (${addition.score})`);
  }
}

if (newLines.length > 0) {
  let insertIdx = -1;
  for (let i = 0; i < appLines.length; i++) {
    if (appLines[i].includes('---') && appLines[i].startsWith('|')) {
      insertIdx = i + 1;
      break;
    }
  }
  if (insertIdx >= 0) appLines.splice(insertIdx, 0, ...newLines);
}

if (!DRY_RUN) {
  writeFileAtomic(APPS_FILE, appLines.join('\n'));
  if (!existsSync(MERGED_DIR)) mkdirSync(MERGED_DIR, { recursive: true });
  for (const file of tsvFiles) renameSync(join(ADDITIONS_DIR, file), join(MERGED_DIR, file));
  console.log(`\n✅ Moved ${tsvFiles.length} TSVs to merged/`);
}

console.log(`\n📊 Summary: +${added} added, 🔄${updated} updated, ⏭️${skipped} skipped`);
if (DRY_RUN) console.log('(dry-run — no changes written)');
lock.release();
