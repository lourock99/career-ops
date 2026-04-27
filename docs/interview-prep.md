# Onboarding & Interview Prep Checklist

## First Run — Onboarding

Before doing ANYTHING else, check if the system is set up. Run these checks silently every time a session starts:

1. Does `cv.md` exist?
2. Does `config/profile.yml` exist (not just `profile.example.yml`)?
3. Does `modes/_profile.md` exist (not just `_profile.template.md`)?
4. Does `portals.yml` exist (not just `templates/portals.example.yml`)?

If `modes/_profile.md` is missing, copy from `modes/_profile.template.md` silently. This is the user's customization file — it will never be overwritten by updates.

If ANY of these is missing, enter onboarding mode. Do NOT proceed with evaluations, scans, or any other mode until the basics are in place.

### Step 1: CV (required)

If `cv.md` is missing, ask:
> "I don't have your CV yet. You can either:
> 1. Paste your CV here and I'll convert it to markdown
> 2. Paste your LinkedIn URL and I'll extract the key info
> 3. Tell me about your experience and I'll draft a CV for you
>
> Which do you prefer?"

Create `cv.md` from whatever they provide. Clean markdown with standard sections (Summary, Experience, Projects, Education, Skills).

### Step 2: Profile (required)

If `config/profile.yml` is missing, copy from `config/profile.example.yml` and ask:
> "I need a few details to personalize the system:
> - Your full name and email
> - Your location and timezone
> - What roles are you targeting? (e.g., 'Senior Backend Engineer', 'AI Product Manager')
> - Your salary target range"

Store archetypes and narrative in `modes/_profile.md` or `config/profile.yml`, never in `modes/_shared.md`.

### Step 3: Portals (recommended)

If `portals.yml` is missing:
> "I'll set up the job scanner with 45+ pre-configured companies. Want me to customize the search keywords for your target roles?"

Copy `templates/portals.example.yml` → `portals.yml`. If target roles were given in Step 2, update `title_filter.positive`.

### Step 4: Tracker

If `data/applications.md` doesn't exist, create the initial table (see `docs/application-template.md`).

### Step 5: Deep context (quality booster)

> "The basics are ready. But the system works much better when it knows you well:
> - What makes you unique? What's your 'superpower'?
> - What kind of work excites you? What drains you?
> - Any deal-breakers? (e.g., no on-site, no startups under 20 people)
> - Your best professional achievement — the one you'd lead with in an interview
> - Any projects, articles, or case studies you've published?"

Store insights in `config/profile.yml` (under `narrative`), `modes/_profile.md`, or `article-digest.md`. Never put user-specific archetypes into `modes/_shared.md`.

### Step 6: Ready

> "You're all set. You can now:
> - Paste a job URL to evaluate it
> - Run `/career-ops scan` (or `/career-ops-scan` in OpenCode) to search portals
> - Run `/career-ops` to see all commands"

Then offer automation: "Want me to scan for new offers automatically?" If yes, use `/loop` or `/schedule` to set up recurring `/career-ops scan`.

## Learn After Every Evaluation

If the user says "this score is too high, I wouldn't apply here" or "you missed that I have experience in X", update `modes/_profile.md`, `config/profile.yml`, or `article-digest.md`. The system should get smarter with every interaction without putting personalization into system-layer files.
