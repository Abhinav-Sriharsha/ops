# Mode: auto-pipeline — Full Pipeline

Trigger when user paste JD (text or URL).

---

## Step 0 — Setup check

Read cv.md + config/profile.yml + modes/_profile.md + modes/_shared.md.
URL: WebFetch page, extract JD text. 404/expired → stop, tell user.
Text: proceed.

---

## Step 1 — Block A: JD Analysis

Output table:

| Field | Value |
|---|---|
| Primary intent | backend / ai_ml / data_eng / fullstack / cloud |
| Variant selected | java / python / de |
| Seniority detected | junior / mid / senior |
| Top 10 ATS keywords | (exact terms as written in JD) |
| Remote policy | full / hybrid / onsite |
| Company + Role | (for report slug) |
| TL;DR | 1-line summary of the role |

---

## Step 2 — Block B: CV Match + Project Selection

Read cv.md + config/profile.yml.

1. Map top 10 JD keywords → which in CV already, which gap
2. Select 2 projects from approved pool (use project selection rules in _shared.md)
3. Find strongest 4–5 experience bullets per company for this JD

Output:
- Keyword gap list (in JD, missing from CV)
- Project pair selected + rationale
- Experience mapping (which bullets lead per company)

---

## Step 3 — Block C: LaTeX Generation (first pass)

Read modes/tailor.md, execute full with inputs from Block A and Block B.
Output: 3 LaTeX blocks (Skills, Experience, Projects).

---

## Step 4 — Block D: Review Loop

Read modes/reviewer.md, execute.
Loop max 3 iterations between Block C and Block D.
Exit when score ≥ 9.0 or iterations exhausted.

---

## Step 5 — Save outputs

1. Run `node reserve-report-num.mjs` → get `{###}`
2. Build slug: `{company-name-kebab-case}`
3. Save report:  `reports/{###}-{slug}-{YYYY-MM-DD}.md`
4. Save LaTeX:   `output/{###}-{slug}-{YYYY-MM-DD}.tex`
   - Insert final 3 blocks into templates/base.tex, replace 3 block markers
5. Write tracker row to `data/tracker-additions/{###}.tsv`
   ```
   {###}\t{YYYY-MM-DD}\t{company}\t{role}\t{score}\t{variant}\tTailored\t[{###}](reports/{###}-{slug}-{date}.md)
   ```
6. Run `node merge-tracker.mjs`
7. Run `node reserve-report-num.mjs --release {###}` (clean up sentinel)

---

## Report Format

```markdown
# Resume Evaluation: {Company} — {Role}

**Date:** {YYYY-MM-DD}
**URL:** {url or "JD text — no URL"}
**Variant:** {java | python | de}
**Projects Selected:** {project 1} + {project 2}

---

## A) JD Analysis
{full Block A output}

## B) CV Match
{full Block B output}

## C) Initial LaTeX Output
{first pass 3 blocks — paste verbatim}

## D) Review Iterations

### Iteration 1
{scorecard + fix instructions}

### Iteration 2 (if run)
{scorecard + fix instructions}

### Iteration 3 (if run)
{scorecard}

## Final Review
{exit report section}

## Final LaTeX Output
{clean final 3 blocks — exactly what was written to .tex file}

## Keywords Injected
{list of JD keywords that made it into the final output}

## Keywords Still Missing
{list or "None"}
```

---

## .tex Output Format

The final .tex file = templates/base.tex with the 3 block markers replaced
by the final tailored LaTeX from Block D.

Replace:
```
% === SKILLS_BLOCK_START === ... % === SKILLS_BLOCK_END ===
% === EXPERIENCE_BLOCK_START === ... % === EXPERIENCE_BLOCK_END ===
% === PROJECTS_BLOCK_START === ... % === PROJECTS_BLOCK_END ===
```

The output must compile cleanly with `pdflatex` or `xelatex`.