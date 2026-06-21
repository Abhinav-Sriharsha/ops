# myops — Data Contract

## User Layer — NEVER auto-updated

Files hold YOUR data. System updates never touch.

```
cv.md
config/profile.yml
modes/_profile.md
data/*
reports/*
output/*
writing-samples/*
interview-prep/*
```

## System Layer — Safe to update

System prompts and scripts. Updates may overwrite.
Put customizations in User Layer files, not here.

```
modes/_shared.md
modes/tailor.md
modes/reviewer.md
modes/auto-pipeline.md
modes/apply.md
modes/scan.md
modes/pipeline.md
modes/patterns.md
modes/style-calibrate.md
templates/base.tex
*.mjs scripts
CLAUDE.md
AGENTS.md
```

## The Rule

User says "customize X" → edit `modes/_profile.md` or `config/profile.yml`.
NEVER edit `modes/_shared.md` for user-specific content.