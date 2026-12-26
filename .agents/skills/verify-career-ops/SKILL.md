---
name: verify-career-ops
description: "Verify career-ops offline pipeline integrity, status normalization, tracker deduplication, and setup prerequisites in an isolated temp directory. Use before shipping changes to tracker scripts, states.yml, or pipeline docs."
disable-model-invocation: true
---

# Verify career-ops

Drives the real tracker maintenance scripts (`normalize-statuses.mjs`, `dedup-tracker.mjs`, and `verify-pipeline.mjs`) against synthetic data in an isolated temporary directory so personal `data/applications.md`, `cv.md`, `config/profile.yml`, and `portals.yml` files are never touched.

## Launch

No persistent server is needed for offline tracker verification. Ensure Node.js 18+ is available and run `doctor` first:

```bash
node scripts/verify-career-ops.mjs doctor --root .
```

## Doctor

Read-only prerequisite check verifying Node.js version, `templates/states.yml`, required scripts (`verify-pipeline.mjs`, `normalize-statuses.mjs`, `dedup-tracker.mjs`, `merge-tracker.mjs`, `doctor.mjs`), `fonts/`, and reporting whether optional user-supplied files (`cv.md`, `config/profile.yml`, `portals.yml`) exist without mutating the checkout:

```bash
node scripts/verify-career-ops.mjs doctor --root .
```

## Drive

Run the isolated synthetic pipeline verification (`normalize-statuses.mjs`, `dedup-tracker.mjs`, and `verify-pipeline.mjs`):

```bash
node scripts/verify-career-ops.mjs run-cli \
  --root . \
  --evidence-dir /tmp/verify-evidence/career-ops
```

The driver copies the scripts plus `templates/states.yml` into `/tmp/career-ops-verify-*`, writes a synthetic `data/applications.md` containing a Spanish status alias (`Evaluada`), a bold status (`**Interview**`), and a duplicate company+role pair (`Acme Verify Corp`), executes dry-run and apply modes, runs `verify-pipeline.mjs`, saves proof artifacts, and removes the temp directory in `finally`.

## Evidence

Proof artifacts live under `/tmp/verify-evidence/career-ops/`:
- `cli-proof.json` recording before/after row summaries, exit codes, and assertions (`statusesNormalized`, `duplicateCollapsed`, `advancedStatusPreserved`, `pipelinePassed`).
- `cli-transcript.txt` containing raw stdout/stderr from every script invocation.

## Cleanup

The driver deletes its `/tmp/career-ops-verify-*` scratch directory automatically on exit. Confirm the repository stays clean and evidence survives:

```bash
git status --short
ls -la /tmp/verify-evidence/career-ops
```

Never delete `/tmp/verify-evidence/career-ops/`.

## Helpers

- `scripts/verify-career-ops.mjs` (executable): `doctor`, `run-cli`.
- `scripts/test-verify-career-ops.mjs`: unit tests (`node --test scripts/test-verify-career-ops.mjs`).

## Feature Map

See [features/README.md](./features/README.md) for the maintained user-facing feature journeys.
