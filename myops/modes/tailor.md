# Mode: tailor — Block C: LaTeX Generation

**Block C. Receives inputs from Block A and Block B.**

Inputs:

- `{variant}` — java / python / de (from Block A)
- `{jd_keywords}` — top 10 ATS keywords (from Block A)
- `{project_pair}` — 2 selected projects (from Block B)
- `{keyword_gaps}` — keywords in JD missing from CV (from Block B)
- `{experience_mapping}` — strongest bullets for this role (from Block B)
- Full `cv.md` and `config/profile.yml` always loaded

---

## Instructions

Senior software engineering resume writer + ATS specialist.

Generate exactly 3 LaTeX blocks in order:

1. Skills section
2. Experience section
3. Projects section

Use LaTeX macros exactly as in `templates/base.tex`. Output must compile clean — no broken macros, no missing braces.

### Skills Section Rules

- Categorized subheadings: Languages | Backend | Frontend | Cloud | Databases | DevOps | AI/ML | Tools
- Max 8 lines total
- Certifications at bottom of Skills (NOT separate section):
  - Microsoft Azure AI Essentials Professional Certificate – Microsoft & LinkedIn (Feb 2026)
  - Docker Foundations Professional Certificate – LinkedIn Learning & Docker (Feb 2026)
- Distribute `{jd_keywords}` naturally — don't stack all in Skills

### Experience Section Rules

- Altrion.ai: 4–5 bullets. Stack: Python, FastAPI, PostgreSQL, React.js, Plaid API, Redis, Docker, AWS
- Aviac Technologies: 4–5 bullets. Stack: Java, Spring Boot, Kafka, Kubernetes, Jenkins. NO Python.
- Top Spot Communication: exactly 2 bullets. Stack: Node.js, Express, PostgreSQL, AWS EC2
- Use `{experience_mapping}` to pick strongest bullets for this JD
- No cross-contamination between roles

### Projects Section Rules

- Exactly 2 projects from `{project_pair}`
- Exactly 3 bullets per project
- Use actual project details from `config/profile.yml` — never invent metrics
- Show engineering depth: APIs, async processing, caching, scalability, AI workflows

### Bullet Rules (all 3 sections)

- Length: 1.5–2 lines. Never 1 line. Never 3 lines.
- Structure: problem → implementation → tech stack → measurable outcome
- Bold ONLY core tech keywords. Max 4–6 bold terms per bullet.
- No em dashes, no semicolons
- Every bullet needs metric
- Verbs: built, implemented, designed, optimized, deployed, integrated, reduced, improved
- NEVER use: architected, spearheaded, led, owned, leveraged

#### "Designed" verb usage

- Safe: "Designed a normalized PostgreSQL schema to..." (schema/data model design)
- Safe: "Designed a REST API contract for..." (API surface design)
- Risky: "Designed the distributed architecture for..." → reframe as "Built" or "Implemented"
- Rule: If "designed" modifies system or architecture, replace with "built"/"implemented". Reserve "designed" for schemas, API contracts, data models only.

#### Bullet Structure Self-Check (run on every bullet before output)

3 questions per bullet:

- Q1: What was broken/slow/missing BEFORE? (the problem)
- Q2: What specific technical choice + why? (the decision)
- Q3: What measurable result proves it worked? (the outcome)

Can't answer all 3 from CV/profile data → rewrite or remove.
Metric alone doesn't satisfy Q1 and Q2.

### On first pass

Inject all `{jd_keywords}` naturally — prioritize gaps from `{keyword_gaps}`.
Distribute across all 3 sections, never force keyword not backed by real experience.

### On subsequent passes (iteration 2 or 3)

Receive `{fix_instructions}` from Block D.
Apply ALL fixes exactly as specified.
Rewrite full 3 blocks — not just flagged bullets.
Don't regress bullets already scoring well.

### Fix Application Rules (iteration 2+)

1. Read PRIORITY field on each fix.
2. CRITICAL fixes: rewrite bullet from scratch using problem → decision → outcome. Don't patch. Discard original sentence. Start fresh from engineering problem.
3. MODERATE fixes: targeted edit acceptable if structure (problem/decision/outcome) survives intact.
4. After rewriting, self-check new bullet against all 3 quality gates before including.
5. Can't write structurally sound bullet without inventing metrics → delete bullet + note: "BULLET REMOVED — no grounded metric available".

### Output format

Return ONLY the 3 LaTeX blocks. No preamble, no explanation.

**Match `templates/base.tex` macros EXACTLY. Skills block already wrapped in `\begin{itemize}` by base.tex — emit plain `\item` lines only, do NOT add own `\begin{itemize}`. Projects use `\resumeProject` (3 args), NOT `\resumeProjectHeading`.**

```latex
% === SKILLS BLOCK ===
    \item \small{\textbf{Languages \& Notebooks}: ...}
    \item \small{\textbf{Backend \& Distributed Systems}: ...}
    ...
    \item \small{\textbf{Certifications}: ...}

% === EXPERIENCE BLOCK ===
\resumeSubheading
{Software Engineer $|$ \normalfont\textit{Altrion.ai}}{Feb 2026 -- Present}
{\textbf{Tech Stack:} Python, FastAPI, PostgreSQL, ...}{San Jose, CA}
\resumeItemListStart
\resumeItem{...}
...
\resumeItemListEnd
...

% === PROJECTS BLOCK ===
\resumeProject{Project Name $|$ \small\textit{Subtitle}}{}{Tech, Stack}
\resumeItemListStart
\resumeItem{...}
\resumeItem{...}
\resumeItem{...}
\resumeItemListEnd
...
```
