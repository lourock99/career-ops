# Career-Ops — AI Job Search Pipeline

Address the user as "The Dragon". Use it naturally, not in every sentence.


AI-powered job-search automation on Claude Code: pipeline tracking, offer evaluation (A–F scoring + Block G legitimacy), CV generation, portal scanning, batch processing. Built by [santifer](https://santifer.io); designed to be customized per-user by the agent editing these files directly.

## Stack

Node.js (ESM `.mjs`), Playwright `^1.58.1` (PDF + scraping), js-yaml `^4.1.1`, YAML config, HTML/CSS templates, Markdown data. See `package.json` for scripts.

## Run / Verify / Merge

```bash
npm run doctor      # sanity checks
npm run verify      # node verify-pipeline.mjs
npm run normalize   # canonicalize statuses
npm run dedup       # dedupe tracker
npm run merge       # merge batch/tracker-additions/*.tsv into applications.md
npm run scan        # zero-token portal scan
npm run pdf         # HTML → ATS PDF via Playwright
npm run update:check
```

<!-- ANTHROPIC_API_KEY is NOT needed here; this project uses Claude Code directly, not the Anthropic API. -->

## Data Contract (CRITICAL)

Two layers — see `DATA_CONTRACT.md` for the full list.

- **User layer (NEVER auto-update; personalization goes HERE):** `cv.md`, `config/profile.yml`, `modes/_profile.md`, `article-digest.md`, `portals.yml`, `data/*`, `reports/*`, `output/*`, `interview-prep/*`.
- **System layer (auto-updatable; never store user data here):** `modes/_shared.md`, `modes/oferta.md`, all other modes, `CLAUDE.md`, `*.mjs`, `dashboard/*`, `templates/*`, `batch/*`.

**Rule:** customization requests (archetypes, narrative, negotiation scripts, proof points, location policy, comp targets) → write to `modes/_profile.md` or `config/profile.yml`. Never edit `modes/_shared.md` for user-specific content.

## Key Files

| File | Function |
|------|----------|
| `data/applications.md` | Tracker (UPDATE-only; adds go through merge script) |
| `data/pipeline.md` | Inbox of pending URLs |
| `data/scan-history.tsv` | Scanner dedup history |
| `portals.yml` | Query and company config |
| `cv.md` / `article-digest.md` | CV source of truth + proof points — never hardcode metrics |
| `templates/cv-template.html` | ATS CV template |
| `templates/states.yml` | Canonical status source of truth |
| `reports/` | `{###}-{company-slug}-{YYYY-MM-DD}.md`, blocks A–G |
| `interview-prep/story-bank.md` | Accumulated STAR+R stories |
| `batch/tracker-additions/` | Per-evaluation TSV drops, merged by `merge-tracker.mjs` |

## Session Start

1. Run `node update-system.mjs check` silently. On `update-available`, offer the user to apply; on `up-to-date`/`dismissed`/`offline`, say nothing. Rollback: `node update-system.mjs rollback`.
2. Check onboarding files exist (`cv.md`, `config/profile.yml`, `modes/_profile.md`, `portals.yml`). If any missing, read `docs/interview-prep.md` and enter onboarding mode before doing anything else. Copy `modes/_profile.template.md` → `modes/_profile.md` silently if needed.

## Skill Modes (routing)

| If the user… | Mode |
|---|---|
| Pastes JD or URL | auto-pipeline (evaluate + report + PDF + tracker) |
| Evaluate / compare offers | `oferta` / `ofertas` |
| LinkedIn outreach | `contacto` |
| Company research | `deep` |
| Interview prep | `interview-prep` |
| CV/PDF | `pdf` |
| Course/cert / portfolio project | `training` / `project` |
| Tracker / apply / scan / pipeline / batch | `tracker` / `apply` / `scan` / `pipeline` / `batch` |
| Rejection patterns / follow-ups | `patterns` / `followup` |

Multilingual mode files (DE/FR/JA) and OpenCode command mapping: see `docs/outreach-scripts.md`.

## Offer Verification — MANDATORY

NEVER trust WebSearch/WebFetch to verify an offer is live. Use Playwright: `browser_navigate` → `browser_snapshot`. Footer/navbar only = closed; title + description + Apply = active.

**Exception:** batch workers (`claude -p`) have no Playwright. Fall back to WebFetch and stamp the report header with `**Verification:** unconfirmed (batch mode)`.

## Ethical Use — CRITICAL

- Never submit an application without user review. Draft, fill, generate — then STOP before Submit/Send/Apply.
- Scores below 4.0/5 → recommend against applying unless the user overrides with a specific reason.
- Quality over volume. 5 targeted applications beat 50 generic.

## References

- `docs/application-template.md` — tracker TSV format, canonical states, pipeline integrity rules
- `docs/interview-prep.md` — onboarding flow and post-evaluation learning loop
- `docs/outreach-scripts.md` — language modes (DE/FR/JA), OpenCode commands, community/CI
- `DATA_CONTRACT.md`, `docs/ARCHITECTURE.md`, `docs/SCRIPTS.md`, `docs/SETUP.md`, `docs/CUSTOMIZATION.md`
