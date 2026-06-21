# myops — Resume Tailoring Pipeline

LaTeX resume tailoring system inside career-ops.
JD → classify → tailor resume → output `.md` report + `.tex` file.

---

## Session Start (every session)

Before any command:
1. Run `node doctor.mjs --json` — setup incomplete? enter onboarding
2. Read `cv.md` + `config/profile.yml` + `modes/_profile.md` + `modes/_shared.md`
3. Dispatch command

---

## Command Routing

| Input | Mode triggered |
|---|---|
| (empty) | Show command menu below |
| JD text or URL | `modes/auto-pipeline.md` |
| `/myops apply` | `modes/apply.md` |
| `/myops scan` | `modes/scan.md` |
| `/myops pipeline` | `modes/pipeline.md` |
| `/myops latex {slug}` | Export .tex for a report slug |
| `/myops patterns` | `modes/patterns.md` |
| `/myops style-calibrate` | `modes/style-calibrate.md` |

---

## Command Menu (show when invoked with no arguments)

```
myops — Resume Tailoring Pipeline

Commands:
  Paste a JD or URL     → Full A→B→C→D tailoring pipeline
  /myops apply          → Application form assistant
  /myops scan           → Scan job portals for new URLs
  /myops pipeline       → Process all pending URLs from inbox
  /myops latex {slug}   → Export .tex file for a report
  /myops patterns       → Analyze rejection patterns
  /myops style-calibrate → Extract your writing voice from writing-samples/

Files:
  cv.md                 → Your canonical resume (edit directly)
  config/profile.yml    → Candidate context (visa, targets, projects)
  modes/_profile.md     → Your customizations (archetypes, narrative)
  data/applications.md  → Application tracker
  data/pipeline.md      → URL inbox for batch processing
  reports/              → .md evaluation reports
  output/               → .tex resume files

Quick start:
  Paste a job description and I'll tailor your resume.
```

---

## Data Contract

**User Layer — NEVER auto-updated:**
`cv.md`, `config/profile.yml`, `modes/_profile.md`, `data/*`, `reports/*`, `output/*`, `writing-samples/*`, `interview-prep/*`

**System Layer — safe to update:**
`modes/_shared.md`, `modes/tailor.md`, `modes/reviewer.md`, `modes/auto-pipeline.md`,
`modes/apply.md`, `modes/scan.md`, `modes/pipeline.md`, `modes/patterns.md`,
`modes/style-calibrate.md`, `templates/base.tex`, `*.mjs`, `CLAUDE.md`, `AGENTS.md`

**Rule:** User customizations → `modes/_profile.md` or `config/profile.yml`. NEVER `modes/_shared.md`.

---

## Onboarding

If `node doctor.mjs --json` returns `onboardingNeeded: true`:

1. **cv.md missing** → "Paste your resume and I'll format it as cv.md"
2. **config/profile.yml missing** → pre-populated from spec, ask user to verify
3. **modes/_profile.md missing** → created from template, ask user to review
4. **templates/base.tex missing** → "Paste your LaTeX preamble or I'll use the default ATS template"

No evaluations until all 4 files exist.

---

## Pipeline Integrity

- NEVER edit `data/applications.md` to ADD entries — write TSV to `data/tracker-additions/` then run `node merge-tracker.mjs`
- YES, edit `data/applications.md` to UPDATE status of existing entries
- All reports: `reports/{###}-{company-slug}-{YYYY-MM-DD}.md`
- All .tex files: `output/{###}-{company-slug}-{YYYY-MM-DD}.tex`
- Report numbering: `node reserve-report-num.mjs`

## TSV Format (8 columns)

```
{###}\t{YYYY-MM-DD}\t{company}\t{role}\t{score}\t{variant}\tTailored\t[{###}](reports/{###}-{slug}-{date}.md)
```

## Canonical Statuses

`Tailored → Applied → Interview → Offer / Rejected / Discarded`

---

## Ethical Use

- NEVER submit an application without the user reviewing it first
- Pause before any "Submit" or "Apply" action
- Quality over quantity — tailored resume to 5 companies beats generic to 50