# Outreach, Language Modes & Community

## Language Modes

Default modes live in `modes/` (English). Additional language-specific modes:

- **German (DACH):** `modes/de/` — DACH vocabulary (13. Monatsgehalt, Probezeit, Kündigungsfrist, AGG, Tarifvertrag). Files: `_shared.md`, `angebot.md` (evaluation), `bewerben.md` (apply), `pipeline.md`.
- **French (France/BE/CH/LU/QC):** `modes/fr/` — CDI/CDD, convention collective SYNTEC, RTT, mutuelle, prévoyance, 13e mois, intéressement/participation, titres-restaurant, CSE, portage salarial. Files: `_shared.md`, `offre.md`, `postuler.md`, `pipeline.md`.
- **Japanese (Japan):** `modes/ja/` — 正社員, 業務委託, 賞与, 退職金, みなし残業, 年俸制, 36協定, 通勤手当, 住宅手当. Files: `_shared.md`, `kyujin.md`, `oubo.md`, `pipeline.md`.

### When to switch

For each language, switch on any of:

1. User says "use {German|French|Japanese} modes" → read from `modes/{de|fr|ja}/`.
2. User sets `language.modes_dir: modes/{de|fr|ja}` in `config/profile.yml` → always use that locale.
3. You detect a JD in that language → suggest switching.

**When NOT to:** if the user applies to English-language roles — even at French, German, or Japanese companies — use the default English modes.

## LinkedIn / Contact Outreach (`contacto` mode)

Invoked via `/career-ops contacto` or `/career-ops-contact`. Finds contacts at the target company and drafts tailored LinkedIn messages. Always draft; never auto-send. The user reviews and sends.

## OpenCode Slash Commands

When using [OpenCode](https://opencode.ai), the following slash commands are available (defined in `.opencode/commands/`):

| Command | Claude Code equivalent | Description |
|---------|------------------------|-------------|
| `/career-ops` | `/career-ops` | Menu or evaluate JD with args |
| `/career-ops-pipeline` | `/career-ops pipeline` | Process pending URLs |
| `/career-ops-evaluate` | `/career-ops oferta` | Evaluate job offer (A–F scoring) |
| `/career-ops-compare` | `/career-ops ofertas` | Compare and rank multiple offers |
| `/career-ops-contact` | `/career-ops contacto` | LinkedIn outreach (find + draft) |
| `/career-ops-deep` | `/career-ops deep` | Deep company research |
| `/career-ops-pdf` | `/career-ops pdf` | Generate ATS-optimized CV |
| `/career-ops-training` | `/career-ops training` | Evaluate course/cert |
| `/career-ops-project` | `/career-ops project` | Evaluate portfolio project idea |
| `/career-ops-tracker` | `/career-ops tracker` | Application status overview |
| `/career-ops-apply` | `/career-ops apply` | Live application assistant |
| `/career-ops-scan` | `/career-ops scan` | Scan portals for new offers |
| `/career-ops-batch` | `/career-ops batch` | Batch processing |
| `/career-ops-patterns` | `/career-ops patterns` | Rejection pattern analysis |
| `/career-ops-followup` | `/career-ops followup` | Follow-up cadence tracker |

Both platforms invoke the same `.claude/skills/career-ops/SKILL.md`. `modes/*` files are shared.

## Community & Governance

- **GitHub Actions**: `test-all.mjs` (63+ checks), auto-labeler (🔴 core-architecture, ⚠️ agent-behavior, 📄 docs), welcome bot.
- **Branch protection** on `main`: CI must pass before merge. No direct pushes (except admin bypass).
- **Dependabot** watches npm, Go modules, and GitHub Actions.
- **Contributing**: issue → discussion → PR linked to issue → CI → review → merge.
- **Code of Conduct**: Contributor Covenant 2.1 (`CODE_OF_CONDUCT.md`).
- **Governance**: BDFL with ladder Participant → Contributor → Triager → Reviewer → Maintainer (`GOVERNANCE.md`).
- **Security**: private vuln reporting (`SECURITY.md`).
- **Support**: help questions go to Discord/Discussions, not issues (`SUPPORT.md`).
- **Discord**: https://discord.gg/8pRpHETxa4
