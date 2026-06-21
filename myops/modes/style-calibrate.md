# Mode: style-calibrate — Extract Writing Voice

Triggered by `/myops style-calibrate`. Reads user writing from `writing-samples/`, extracts voice profile, writes into `modes/_profile.md → Writing Style` (user layer — never overwritten by updates).

---

## Step 0 — Gather samples

Read every file in `writing-samples/` EXCEPT `README.md`.
Accepted: `.md`, `.txt`, `.pdf` (extract text).

If only `README.md` present (no real samples):
> "No writing samples found. Drop blog posts, project READMEs, cover letters, or
> design docs into `writing-samples/` (`.md`/`.txt`/`.pdf`), then run `/myops style-calibrate` again."
Then STOP.

---

## Step 1 — Analyze

Across all samples, extract:
- **Sentence rhythm** — avg length, short-vs-long mix, fragment use
- **Verb habits** — favored action verbs, active vs passive lean
- **Tone** — plain/technical/punchy/formal; hedging level
- **Punctuation tics** — em dashes, semicolons, parentheticals, lists
- **Vocabulary** — concrete-vs-abstract, jargon density, signature phrases
- **Openers** — how sentences/paragraphs start; repetition to avoid

Ground every trait in samples. Do NOT invent traits not present.
Note conflicts with `modes/_shared.md → Global Rules` (e.g. user loves em dashes but resume bullets ban them) — resume rules win for bullets; voice profile guides prose (cover letters, outreach).

---

## Step 2 — Write profile

Replace `## Writing Style` section in `modes/_profile.md` with:

```markdown
## Writing Style

_Calibrated {YYYY-MM-DD} from {N} sample(s)._

- Rhythm: {finding}
- Verbs: {finding}
- Tone: {finding}
- Punctuation: {finding}
- Vocabulary: {finding}
- Avoid: {anti-patterns absent from the user's voice}
```

Keep tight — 6 bullets max. Block read at tailor time and during `apply` mode for cover letters / outreach.

---

## Step 3 — Confirm

> "Calibrated your writing style from {N} sample(s) → `modes/_profile.md`. Cover
> letters and outreach will now match your voice. Add more samples and re-run anytime."