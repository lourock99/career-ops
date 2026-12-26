# Setup Doctor and Safety

Checks local runtime prerequisites while keeping personal career data, external job portals, and paid model APIs completely untouched during verification.

## Sub-features
- Runtime check for Node.js 18+, `templates/states.yml`, required `.mjs` scripts, and `fonts/`.
- Non-failing reporting of optional user-supplied files (`cv.md`, `config/profile.yml`, `portals.yml`).
- Upstream `doctor.mjs` compatibility for interactive setup checks.

## How to get to it (user POV)
Run `node doctor.mjs` for full interactive setup checks, or `node scripts/verify-career-ops.mjs doctor` for a read-only JSON check safe for CI and fresh checkouts.

## Driving it with scripts/verify-career-ops.mjs
Preconditions: Node.js 18+ and a checkout of `career-ops`.

Run `node scripts/verify-career-ops.mjs doctor --root .` and verify JSON output has `"ok": true` and lists `optionalUserFiles`.

## Gotchas
- Fresh clones intentionally omit personal files (`cv.md`, `config/profile.yml`, `portals.yml`, `data/applications.md`) because `.gitignore` excludes them.
- Never run `scan.mjs`, `check-liveness.mjs`, or portal scrapers during offline verification; those hit live external endpoints.
