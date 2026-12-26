# Tracker Dedup and Merge

Prevents duplicate company+role entries from splitting evaluation scores or dropping more advanced application states.

## Sub-features
- Fuzzy duplicate grouping by normalized company and role (`dedup-tracker.mjs`).
- Status rank preservation (for example `Applied` outranks `Evaluated` even if the duplicate has a slightly lower score).
- Dry-run preview (`--dry-run`) and tracker batch merging (`merge-tracker.mjs`).

## How to get to it (user POV)
Run `node dedup-tracker.mjs --dry-run` to inspect candidate merges before applying `node dedup-tracker.mjs`.

## Driving it with scripts/verify-career-ops.mjs
Preconditions: Node.js 18+ and an intact `dedup-tracker.mjs` script.

`node scripts/verify-career-ops.mjs run-cli` seeds two `Acme Verify Corp` / `Staff Cloud Platform Engineer` rows (`4.50/5 Evaluated` and `4.20/5 Applied`), runs dry-run and apply modes in an isolated temp directory, and asserts `duplicateCollapsed === true` and `advancedStatusPreserved === true`.

## Gotchas
- `dedup-tracker.mjs` uses `STATUS_RANK` containing both English canonical labels and legacy Spanish aliases.
- Stopwords remove seniority, location, and `engineer` tokens during fuzzy role matching, and `roleMatch` requires at least 2 remaining overlapping words (`overlap.length >= 2 && ratio >= 0.6`), so single-token roles such as `Staff Platform Engineer` are flagged by `verify-pipeline.mjs` but not collapsed by `dedup-tracker.mjs`.
