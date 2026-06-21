# Mode: apply — Application Assistant

Triggered by `/myops apply`. Read live application form + evaluation report for company, generate pre-filled answers for common fields.

---

## Workflow

```
1. DETECT      → URL or screenshot of application form
2. IDENTIFY    → Extract company + role from the page
3. SEARCH      → Match against existing reports in reports/
4. LOAD        → Read full report
5. PREFLIGHT   → Confirm liveness + company/role match before drafting
6. ANALYZE     → Identify ALL visible form questions
7. GENERATE    → For each question, generate a personalized response
8. PRESENT     → Show formatted responses for copy-paste
```

---

## Preflight Gate

Before generating any application answers:
1. Read visible URL, page title, company, role.
2. Check expired/closed signals.
3. Compare visible company+role against matched report.
4. Mismatch → stop, ask candidate confirm.
5. Closed posting → refuse generate unless candidate overrides.

---

## Visa / Sponsorship Answers

Read `config/profile.yml → candidate`:
- "Do you require sponsorship now?" → **No** (OPT authorized through ~2029)
- "Will you require sponsorship in the future?" → **Yes** (circa 2029)
- Roles needing clearance/PERM/citizenship → flag disqualifier, recommend skip

---

## Form Question Handling

Each field:
- Work authorization / visa → read from profile.yml
- Years of experience → calculate from experience dates in profile.yml
- Cover letter field → use tailored narrative from report
- Open-ended questions → ground in cv.md bullets and report proof points

**NEVER invent answers for:** legal, demographic, salary, visa/sponsorship, clearance, disability, veteran, background check, or self-identification questions unless answer explicit in config/profile.yml.

---

## Output Format

```
## Responses for {Company} — {Role}

Based on: Report #{###} | Score: {X.X}/10 | Variant: {java|python|de}

---

### 1. {Exact form question}
> {Response ready for copy-paste}

### 2. {Next question}
> {Response}

---

Notes:
- {Any mismatch observations}
- {Fields needing candidate confirmation}
```

---

## Post-Apply

Candidate confirms submission:
1. Update status in `data/applications.md`: `Tailored` → `Applied`
2. Note submission date in tracker