# Portfolio brief

Status: **draft, waiting for approval** · 4 Dec 2026
Source: `docs/portfolio-prompt.md` plus the interview. Where they disagree, the interview wins.

## 1. Baseline: what ships first

**Pages**

- `/`: hero, current role, three selected works, stack, contact
- `/experience`: both roles with tagged entries, then education
- `/work`: five short case studies, then the side projects
- `/work/[slug]`: one case study each
- `/resume`: one printable page with a "Save as PDF" button
- `/resume.json`: the same data as JSON
- `/about`: a short page in your voice
- A 404 page

**Basics**

- Static pages, readable on phone and desktop.
- Light and dark themes. The site follows your system and adds a toggle.
- WCAG AA accessibility, page metadata, sitemap, robots and a social image.
- A footer build stamp (date and commit hash).

**Quality**

- One `check` script: lint, types, content validation, tests and build.
- A Playwright smoke test with an accessibility scan.
- GitHub Actions CI.
- A README and a few short decision records.

## 2. After baseline

You've already chosen these. I'll build them once the baseline is approved and working.

- Command palette (⌘K / Ctrl+K)
- `/llms.txt`
- Notes, hidden until three posts exist
- Subtle scroll fade-in
- Headshot and project screenshots, once you send them

## 3. Decisions

- **Goal:** a full-time role with backend-leaning full-stack work. Written for both Philippine and remote readers.
- **Headline:** "Full-stack developer who owns the parts that have to work."
- **Subline:** "I build for the moment things go wrong: the dropped call, the retried payment, the bad deploy."
- **Main buttons:** [Email me] and [Résumé]. Email is a plain link everywhere.
- **Voice:** plain and direct. No availability line, and no freelance line.
- **Title:** "Junior Full-Stack Developer" appears exactly, but only in the timeline, résumé and the Current role block. Never in the headline.
- **Naming:** the employers are named. The SRRV client is not. Third parties are described generically (no PhilHealth or Maya by name). No numbers anywhere.
- **Concept:** a dated timeline with four tags: Added, Changed, Fixed, Security. No version numbers.
- **Look:** one text column, IBM Plex Sans + Mono, vermilion accent. Every colour passes AA in both themes.
- **Hosting:** Vercel free tier, public repository, no domain yet (`SITE_URL`), no analytics.
- **README:** says the site was built with an AI coding agent from a written brief.

## 4. Home page

```
Lemnuel Lumaban          Work  Experience  Résumé  About   ◐
─────────────────────────────────────────────────────────────
Full-stack developer who owns the parts
that have to work.

I build for the moment things go wrong: the dropped
call, the retried payment, the bad deploy.

Manila, PH · UTC+8                    [Email me] [Résumé]

CURRENT ROLE
Aug 2025 – now · Junior Full-Stack Developer
Lifesaver Medicords · Next.js, Go, MySQL, Redis, AWS
  ADDED     Teleconsultation over WebRTC (co-developed)
  SECURITY  Idempotent, server-enforced subscription billing
  CHANGED   Zero-downtime deploys, one-command rollback
  FIXED     Production timeouts
                                       Full experience →
SELECTED WORK
Subscription billing         payment retried → charged once
Release process           bad deploy → one-command rollback
SRRV visa platform  a save fails → the change undoes itself

STACK      five rows from your résumé
CONTACT    Email · LinkedIn · GitHub
─────────────────────────────────────────────────────────────
Deployed 4 Dec 2026 · a1b2c3d · /resume.json
```

## 5. Content

**Experience** (entries rewritten from your résumé in a plain voice)

- **Lifesaver Medicords**, Junior Full-Stack Developer, Aug 2025 – present. Healthcare platform.
  - Added: teleconsultation (co-developed), insurer integration, digital prescriptions, Google and Apple sign-in, tests, CI, technical docs
  - Changed: Go architecture standard, zero-downtime deploys with rollback, smaller bundle, hardened background jobs
  - Fixed: production timeouts
  - Security: idempotent billing, HIPAA-aligned access control, rate limiting
- **Sunshine Multi Plus**, Intern and Part-Time, Dec 2024 – Aug 2025. Desktop ERP.
  - Added: Inventory, Sales, Purchasing, Dispatching (led), Item Entry, Canvass Sheet and quotation modules
  - Changed: SQL Server views and procedures, MVC structure, Redis caching
- **Education:** NU Manila, BS IT (Dean's Lister). PUP, Diploma in ICT (President's and Dean's Lister).

**Side projects:** Duewise (Nov 2026), SRRV visa platform (freelance, Jun – Jul 2026), Inventory PWA (May 2026). Each gets a stack line and a few tagged entries.

**Case studies:** about 150 to 250 words each. Each covers what it is, what you did, one small diagram and the result in words.

| Case study | Path line |
|---|---|
| Subscription billing | payment retried → charged once |
| Release process | bad deploy → one-command rollback |
| SRRV admin dashboard | a save fails → the change undoes itself |
| Teleconsultation (co-developed) | connection drops → the call recovers |
| Go backend standard | an error anywhere → one response shape, logged |

**Never shown:** phone number, street address, "longest-tenured", "senior-level", anything private.

## 6. Still needed from you

1. Confirm two things: SRRV's three tiers are applicant, admin and super admin, and "Canvass Sheet" means supplier price comparison.
2. Later: headshot, project screenshots, Notes posts, a domain, project links.

## 7. Before scaffolding

- WSL has no Node. Only Windows Node v24 is installed. I'll ask how you want to run it.
- I'll remove the one-line `README.md`, because the scaffolder likely refuses a folder that contains it.
- I'll add `.gitattributes` to stop the line-ending noise.
