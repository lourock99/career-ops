# Pipeline Integrity

Validates `data/applications.md` against the canonical schema defined in `templates/states.yml` and ensures tracker rows are well-formed.

## Sub-features
- Canonical status validation and markdown-bold rejection.
- Duplicate company+role detection.
- Score formatting (`X.XX/5`, `N/A`, or `DUP`), report link checks, and pending TSV checks under `batch/tracker-additions/`.

## How to get to it (user POV)
Run `node verify-pipeline.mjs` from the repository root after evaluating offers or updating the tracker.

## Driving it with scripts/verify-career-ops.mjs
Preconditions: Node.js 18+ and an intact `templates/states.yml` plus `verify-pipeline.mjs`.

Execute `node scripts/verify-career-ops.mjs run-cli --root . --evidence-dir /tmp/verify-evidence/career-ops`. The driver runs `verify-pipeline.mjs` in an isolated temp directory after normalization and dedup and asserts exit code `0`.

## Gotchas
- `verify-pipeline.mjs` resolves `CAREER_OPS` relative to its own file location via `fileURLToPath(import.meta.url)`, so copying the script into a temp directory isolates all reads and writes.
- Fresh checkouts without `data/applications.md` exit `0` with a setup notice.
