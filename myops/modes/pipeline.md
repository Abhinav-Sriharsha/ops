# Mode: pipeline — Batch URL Inbox Processor

Triggered by `/myops pipeline`.

Reads `data/pipeline.md` (URL inbox).
Each URL: run auto-pipeline mode.
Sequential — not parallel (volume too low for workers).

---

## Workflow

```
1. Read data/pipeline.md
2. Extract all URLs (lines that start with http)
3. For each URL:
   a. Run auto-pipeline (Steps 0–5)
   b. Mark URL as processed in pipeline.md
   c. Continue to next
4. When done: show summary table of all processed URLs + scores
```

---

## Processing Mark Format

After process, mark line in pipeline.md:
```
<!-- DONE: {###}-{slug} score={X.X} -->
https://example.com/jobs/123
```

---

## Error Handling

URL returns 404 or expired:
- Mark `<!-- DEAD: {url} -->` in pipeline.md
- Skip, next URL
- List in summary as "Expired/Closed"

---

## Summary Output

```
## Pipeline Run — {YYYY-MM-DD}

| # | Company | Role | Score | Variant | Status |
|---|---------|------|-------|---------|--------|
| {###} | {company} | {role} | {X.X}/10 | {variant} | Tailored |
...

{N} processed | {M} expired | {P} skipped
```