#!/usr/bin/env node
/**
 * scan.mjs — Zero-token portal scanner for myops.
 * Adapted from career-ops/scan.mjs.
 * Uses providers/ from the parent career-ops directory.
 * Pipeline and scan-history paths point to myops/data/.
 *
 * Usage:
 *   node scan.mjs                  # scan all enabled companies
 *   node scan.mjs --dry-run        # preview without writing files
 *   node scan.mjs --company Cohere # scan a single company
 */

import { readFileSync, writeFileSync, appendFileSync, existsSync, mkdirSync } from 'fs';
import { pathToFileURL, fileURLToPath } from 'url';
import path from 'path';
import yaml from 'js-yaml';

const MYOPS_DIR = path.dirname(fileURLToPath(import.meta.url));
const CAREER_OPS_DIR = path.dirname(MYOPS_DIR);
const PROVIDERS_DIR = path.join(CAREER_OPS_DIR, 'providers');

// Paths relative to myops/
const SCAN_HISTORY_PATH = path.join(MYOPS_DIR, 'data', 'scan-history.tsv');
const PIPELINE_PATH = path.join(MYOPS_DIR, 'data', 'pipeline.md');
const APPLICATIONS_PATH = path.join(MYOPS_DIR, 'data', 'applications.md');

// Use parent portals.yml or myops/portals.yml if it exists
const PORTALS_PATH = existsSync(path.join(MYOPS_DIR, 'portals.yml'))
  ? path.join(MYOPS_DIR, 'portals.yml')
  : path.join(CAREER_OPS_DIR, 'portals.yml');

mkdirSync(path.join(MYOPS_DIR, 'data'), { recursive: true });

const DRY_RUN = process.argv.includes('--dry-run');
const COMPANY_FILTER = (() => {
  const idx = process.argv.indexOf('--company');
  return idx !== -1 ? process.argv[idx + 1]?.toLowerCase() : null;
})();

// Load scan history for dedup
function loadHistory() {
  if (!existsSync(SCAN_HISTORY_PATH)) return new Set();
  const lines = readFileSync(SCAN_HISTORY_PATH, 'utf-8').split('\n').slice(1); // skip header
  return new Set(lines.map(l => l.split('\t')[0]).filter(Boolean));
}

// Load applied URLs from tracker to avoid re-scanning
function loadApplied() {
  if (!existsSync(APPLICATIONS_PATH)) return new Set();
  const content = readFileSync(APPLICATIONS_PATH, 'utf-8');
  const urls = [...content.matchAll(/https?:\/\/[^\s\)]+/g)].map(m => m[0]);
  return new Set(urls);
}

// Load portals config
function loadPortals() {
  if (!existsSync(PORTALS_PATH)) {
    console.error(`No portals.yml found at ${PORTALS_PATH}`);
    process.exit(1);
  }
  return yaml.load(readFileSync(PORTALS_PATH, 'utf-8'));
}

// Load providers from career-ops providers/ directory
async function loadProviders() {
  const { readdirSync } = await import('fs');
  const providers = new Map();
  if (!existsSync(PROVIDERS_DIR)) return providers;
  const files = readdirSync(PROVIDERS_DIR)
    .filter(f => f.endsWith('.mjs') && !f.startsWith('_'))
    .sort();
  for (const file of files) {
    try {
      const mod = await import(pathToFileURL(path.join(PROVIDERS_DIR, file)).href);
      const provider = mod.default;
      if (provider?.id && provider?.fetch) {
        providers.set(provider.id, provider);
      }
    } catch (err) {
      process.stderr.write(`scan: failed to load provider ${file}: ${err.message}\n`);
    }
  }
  return providers;
}

async function main() {
  console.log('myops scanner — zero-token portal scan\n');

  const history = loadHistory();
  const applied = loadApplied();
  const portals = loadPortals();
  const providers = await loadProviders();

  console.log(`Providers loaded: ${[...providers.keys()].join(', ')}`);
  console.log(`History: ${history.size} seen URLs\n`);

  const tracked = portals.tracked_companies || [];
  const results = [];
  const today = new Date().toISOString().split('T')[0];

  for (const entry of tracked) {
    if (!entry.enabled) continue;
    if (COMPANY_FILTER && entry.name?.toLowerCase() !== COMPANY_FILTER) continue;

    const provider = providers.get(entry.provider);
    if (!provider) {
      // Try auto-detect
      let detected = null;
      for (const [, p] of providers) {
        if (p.detect) { detected = p.detect(entry); if (detected) { detected._provider = p; break; } }
      }
      if (!detected) { process.stderr.write(`scan: no provider for ${entry.name}\n`); continue; }
      entry._detectedProvider = detected._provider;
    }

    try {
      const ctx = { fetch: globalThis.fetch };
      const p = entry._detectedProvider || provider;
      const jobs = await p.fetch(entry, ctx);
      for (const job of (jobs || [])) {
        if (!job.url) continue;
        const url = job.url.split('?')[0]; // strip query params for dedup
        if (history.has(url) || applied.has(url)) continue;

        results.push({ ...job, url, company: job.company || entry.name, date: today });
      }
    } catch (err) {
      process.stderr.write(`scan: error fetching ${entry.name}: ${err.message}\n`);
    }
  }

  console.log(`\n📋 Found ${results.length} new jobs\n`);

  if (results.length === 0) {
    console.log('No new jobs found. All up to date.');
    return;
  }

  if (!DRY_RUN) {
    // Append to scan-history
    const historyLines = results.map(j => `${j.url}\t${j.title}\t${j.company}\t${j.date}`).join('\n');
    appendFileSync(SCAN_HISTORY_PATH, (existsSync(SCAN_HISTORY_PATH) ? '\n' : '') + historyLines);

    // Append to pipeline.md
    const pipelineLines = results.map(j => `${j.url} | ${j.company} — ${j.title}`).join('\n');
    const existing = existsSync(PIPELINE_PATH) ? readFileSync(PIPELINE_PATH, 'utf-8') : '# Pipeline — URL Inbox\n\n';
    writeFileSync(PIPELINE_PATH, existing.trimEnd() + '\n' + pipelineLines + '\n');

    console.log(`✅ Added ${results.length} URLs to data/pipeline.md`);
    console.log(`✅ Updated data/scan-history.tsv`);
  } else {
    console.log('(dry-run — no files written)');
    results.slice(0, 10).forEach(j => console.log(`  ${j.company} — ${j.title}: ${j.url}`));
    if (results.length > 10) console.log(`  ... and ${results.length - 10} more`);
  }
}

main().catch(err => {
  console.error('scan.mjs failed:', err.message);
  process.exit(1);
});
