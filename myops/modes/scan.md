# Mode: scan — Portal Scanner

Trigger: `/myops scan`.

Runs `node scan.mjs` — hits Greenhouse/Ashby/Lever APIs direct, zero LLM cost. New URLs append to `data/pipeline.md` for later. Dedup against `data/scan-history.tsv`.

---

## Workflow

```
1. node scan.mjs
2. New URLs → appended to data/pipeline.md
3. Seen URLs → deduplicated via data/scan-history.tsv
4. Report: N new roles found, M already seen
5. Ask: "Run pipeline now to evaluate these?" → if yes, trigger pipeline mode
```

---

## Config

Portal targets in `../portals.yml` (parent career-ops portals). Add companies: edit `../portals.yml` or make `myops/portals.yml` to override.

---

## Notes

scan.mjs reads providers/ from parent career-ops dir. Pipeline + scan-history paths point to myops/data/.