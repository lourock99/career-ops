# career-ops Feature Map

Maintained verification map for offline tracker and setup workflows in `career-ops`.

- [Pipeline Integrity](./pipeline-integrity.md): `verify-pipeline.mjs` schema, status, duplicate, score, and report link checks.
- [Status Normalization](./status-normalization.md): `normalize-statuses.mjs` alias cleanup and markdown-bold stripping per `templates/states.yml`.
- [Tracker Dedup and Merge](./tracker-dedup-and-merge.md): `dedup-tracker.mjs` duplicate collapsing, status rank preservation, and `merge-tracker.mjs` contract.
- [Setup Doctor and Safety](./setup-doctor-and-safety.md): `doctor.mjs` prerequisites and isolation from personal user data or live job portals.
