# Status Normalization

Converts Spanish aliases, markdown-bold wrappers, and trailing dates in the `Status` column to canonical English labels from `templates/states.yml`.

## Sub-features
- Dry-run preview (`--dry-run`) without modifying `data/applications.md`.
- Canonical mapping (`Evaluada` to `Evaluated`, `Aplicado` to `Applied`, `**Interview**` to `Interview`, `DESCAR...` to `Discarded`).
- Moving duplicate/repost notes into the `Notes` column.

## How to get to it (user POV)
Run `node normalize-statuses.mjs --dry-run` to preview changes, then `node normalize-statuses.mjs` to apply them.

## Driving it with scripts/verify-career-ops.mjs
Preconditions: Node.js 18+ and an intact `normalize-statuses.mjs` script.

`node scripts/verify-career-ops.mjs run-cli` seeds `Evaluada` and `**Interview**`, runs both `--dry-run` and apply modes inside `/tmp/career-ops-verify-*`, and asserts `statusesNormalized === true` in `cli-proof.json`.

## Gotchas
- Always keep `templates/states.yml` in sync with `ALIASES` and `CANONICAL_STATUSES` in `verify-pipeline.mjs` and `normalize-statuses.mjs`.
- Never run mutating normalization directly against a user's real `data/applications.md` during automated verification.
