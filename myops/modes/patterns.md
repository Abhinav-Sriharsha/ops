# Mode: patterns — Rejection Pattern Analyzer

Triggered by `/myops patterns`.

Reads `data/applications.md` plus all reports in `reports/`. Analyzes what work, what no work.

---

## Analysis Dimensions

**1. Variant performance**
- Which variants (java / python / de) get Interviews vs Rejected/Discarded?
- Avg score per variant

**2. Project pair correlation**
- Which project combos in highest-scoring evals?
- Which in lowest?

**3. JD type weaknesses**
- Which primary intents (backend / ai_ml / data_eng / fullstack / cloud) have worst keyword match scores?
- Where KD consistently low?

**4. Score distribution**
- Evals per score band: 9+, 8-9, 7-8, <7
- Status breakdown: Tailored / Applied / Interview / Rejected / Discarded

**5. Keyword gaps recurring**
- Scan all reports for "Keywords Still Missing" sections
- Which missing keywords appear most?

---

## Output Format

```
## Pattern Analysis — {YYYY-MM-DD}

### Variant Performance
| Variant | Count | Avg Score | Interviews | Rejections |
|---------|-------|-----------|------------|------------|
| python  | N     | X.X       | N          | N          |
| java    | N     | X.X       | N          | N          |
| de      | N     | X.X       | N          | N          |

### Top Project Pairs
...

### Recurring Keyword Gaps
These keywords appear missing most often across all evaluations:
- {keyword}: missing in {N}/{total} evaluations

### Recommendations
1. {Actionable recommendation}
2. ...
```