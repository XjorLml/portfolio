# Build my portfolio site

You are going to build my personal portfolio site with me. I'm Lemnuel Lumaban, a full-stack developer in Manila. The site has one job: get me interviews for full-stack and backend-leaning roles. It has two readers. A recruiter gives it 30 seconds on a phone and needs to know who I am, what I do and how to reach me. An engineer gives it three minutes and wants to see how I make decisions.

Work in this order. Each step ends with me, so don't run ahead.

1. Read this whole file, then tell me in a few lines what you understood and anything that looks contradictory.
2. Interview me (section 6). No site code yet.
3. Write the brief to `docs/brief.md` and wait for my approval.
4. Scaffold the project and build the home page only. Show it to me and wait for feedback.
5. Build the rest in milestones, verify it and hand over (sections 8 and 9).

If you have a dedicated tool for asking me questions, use it. If you can't run commands or edit files, give me the commands and file contents to apply myself.

## 1. Who I am

I'm a backend-leaning full-stack developer who takes features from requirements to release. The thread through my work is what happens when things go wrong: a dropped call recovers, a retried payment is charged once, a bad deploy rolls back with one command, a failed save undoes itself, an app keeps working offline. Around that sits the work that makes a team dependable: tests, the release process, an architecture standard and the documentation. My title is junior, and I already lead technical decisions on my team.

I am not a visual or creative-coding developer. The site should win on clarity and engineering judgment. It should also be a work sample in itself: typed content, tests, CI and a short decision log, because that is how I work.

## 2. Facts you can use

Everything on the site comes from this section or from my answers in the interview. If the two disagree, my answer wins.

**Identity**

- Name: Lemnuel Lumaban
- Title on my résumé: Full-Stack Software Developer
- Location to show: Manila, Philippines
- Email: lumaban.lemnuel.1@gmail.com
- GitHub: https://github.com/XjorLml
- LinkedIn: https://linkedin.com/in/lemnuel-lumaban-046212253

**Skills, as grouped on my résumé**

- Languages: TypeScript, JavaScript, Go, C#, SQL
- Frontend: React, Next.js, .NET Framework, Material UI, Tailwind CSS, React Query
- Backend: Gin, GORM, Node.js, Express.js, RESTful APIs, WebSocket, WebRTC, Server-Sent Events
- Database: SQL Server, MySQL, Supabase, Redis
- Tools: Git, GitHub, GitHub Actions, Postman, Trello, Vitest, Playwright, nginx, pm2, Agile/Scrum, AWS (EC2, S3, RDS)

**Junior Full-Stack Developer, Lifesaver Medicords Inc., Quezon City. August 2025 to present.**
A healthcare platform. Stack: Next.js, Go, MySQL, Redis, AWS.

- As the longest-tenured developer on the team, took on senior-level responsibilities: led technical decisions, defined feature requirements and planned work in Scrum sprints.
- Owned the technical documentation: system design, architecture decision records, product requirement documents, and API integration guides for the mobile and admin teams.
- Built and extended core features, including the PhilHealth Konsulta/YAKAP integration, digital prescriptions with QR verification, and Google and Apple sign-in.
- Co-developed teleconsultation using WebRTC with WebSocket signalling, TURN relay support, dropped-call recovery, and real-time doctor availability over Redis Pub/Sub and Server-Sent Events.
- Secured Maya card-vault subscription billing so that payments and renewals are reliable, idempotent and enforced on the server.
- Improved reliability and performance: fixed production timeouts, hardened background jobs and reduced frontend bundle size.
- Drove HIPAA-aligned security improvements: closed access-control gaps, protected secrets and patient data, and added rate limiting and dependency vulnerability management.
- Set a layered architecture standard for the Go Gin backend and moved features onto it, with consistent error handling and structured logging.
- Introduced automated unit, integration and end-to-end tests across the stack with Go's testing package, Vitest and Playwright.
- Owned the release process: zero-downtime deployments to AWS EC2 with one-command rollback, and continuous integration with GitHub Actions.

**Intern and Part-Time, Sunshine Multi Plus Corporation, Quezon City. December 2024 to August 2025.**
A desktop ERP system. Stack: WinForms, Go, SQL Server, Redis.

- Built Inventory, Sales and Purchasing modules with WinForms, Go and SQL Server.
- Led the new Dispatching module, which streamlined dispatch operations and internal coordination.
- Built the Item Entry module end to end: validation rules, auto-generated item codes and image upload.
- Built a Canvass Sheet module with order-quantity and price-validity checks, and dynamic cost computation that auto-generates purchase orders.
- Extended the Sales Quotation module with templated multi-version quotes and real-time WebSocket collaboration.
- Designed and optimised SQL Server views and stored procedures for query reliability and data integrity.
- Structured backend services and REST APIs with MVC and database migration support.
- Added Redis caching to reduce database load and improve response times on high-frequency operations.
- Took part in the full Scrum cycle, and mentored and onboarded new interns.

**SRRV, freelance. June to July 2026.** Stack: Next.js, Supabase.

- A visa management platform for applicants, admins and super admins. A centralised admin dashboard cut processing time.
- Admin modules: real-time KPI dashboards, split-view application review, document review with zoom and signed URLs, and payment analytics with CSV export.
- Defence-in-depth RBAC: three-tier role resolution, middleware route gating, and Server Action wrappers for structured error handling.
- Optimistic UI for document status and plan toggles, with automatic rollback on failure.

**Inventory Management PWA, personal. May 2026.** Stack: Next.js, Supabase, Gemini AI.

- A Progressive Web App for household inventory: stock levels, low-stock alerts and auto-generated shopping lists.
- A conversational AI assistant with streaming responses that answers from live inventory data ("what can I cook?", "what should I buy?").
- Server-side authentication with middleware-based session refresh and role-based route protection.
- Full test coverage with Jest 30 and React Testing Library, including a custom automated QA agent for reporting.

**Duewise, an offline bill and due-date tracker, personal. November 2026.** Stack: C#, .NET 10 MAUI, SQLite, xUnit, GitHub Actions.

- An offline-first Android app for bills, subscriptions and recurring payments, with a dashboard, calendar and data backup.
- Local reminder notifications with quick payment actions. Works fully without a connection.
- A layered MVVM design that separates business logic from the UI and data layers, with versioned database migrations.
- Automated tests and CI with xUnit and GitHub Actions, plus a signed release pipeline for Android builds.
- Built with a spec-driven, AI-assisted workflow: acceptance criteria, architecture decision records and test-first practice.

**Education**

- BS Information Technology, major in Mobile and Web Applications. National University Manila. April 2023 to June 2025. Dean's Lister.
- Diploma in Information and Communications Technology. Polytechnic University of the Philippines. June 2019 to October 2022. President's Lister and Dean's Lister.

## 3. Design: Release Notes

The site presents my career the way a well-kept project presents its releases. Each role is a release with a version number. Each thing I did is an entry tagged Added, Changed, Fixed or Security, the headings from [Keep a Changelog](https://keepachangelog.com). Case studies read like decision records.

I chose this for two reasons. Releases, security fixes and decision records are what I own at work, so the form matches the content. And a changelog is still a dated timeline, so a recruiter who has never seen one can read it.

Treat the concept as a flavour. If a concept detail slows the 30-second reader down, drop the detail.

**Home page, roughly.** Names and wording in this sketch are placeholders until the interview settles them.

```
lemnuel lumaban        work  changelog  resume   v2.3
──────────────────────────────────────────────────────
Full-stack developer who owns the parts
that have to work.
Manila, PH · UTC+8                 [Email me] [Résumé]

LATEST RELEASE
v2.0 · Aug 2025 – now · Junior Full-Stack Developer
Lifesaver Medicords · Next.js, Go, MySQL, Redis, AWS
  ADDED     Teleconsultation over WebRTC + WebSocket
  SECURITY  Rate limiting, vulnerability management
  FIXED     Production timeouts and background jobs
  CHANGED   Zero-downtime deploys, one-command rollback
                                    Full changelog →
SELECTED WORK
Teleconsultation                                     →
  call drops → the call recovers
Subscription billing                                 →
  payment retried → charged once
Release process                                      →
  bad deploy → one-command rollback

STACK  five short rows by layer, most-used first
──────────────────────────────────────────────────────
Deployed 4 Dec 2026 · commit a1b2c3d · curl /resume.json
```

**Version numbers.** This is my proposal; confirm it with me in the interview.

- A major version is a role: v1.0 Intern and Part-Time (December 2024), v2.0 Junior Full-Stack Developer (August 2025).
- A minor version is a side project shipped during that role: v2.1 Inventory Management PWA (May 2026), v2.2 SRRV (June to July 2026), v2.3 Duewise (November 2026).
- The header shows the latest version.
- Education sits at the end of the changelog, either as pre-release entries (v0.1, v0.2) or as a plain block, whichever reads better.

**Tags.** Use only these four. A résumé bullet that covers two things can become two entries.

- Added: something new I built.
- Changed: something existing I improved or restructured.
- Fixed: a fault I removed.
- Security: access control, secrets, rate limiting, payment safety.

**Path lines.** Each item under Selected work, and each case-study header, carries one line in everyday words: what goes wrong, then what happens instead. Use one only where it is literally true, and describe designed behaviour, never an incident at an employer. Where none fits, write a plain one-line outcome. Set the line in mono, with the first half in grey, the arrow in the accent colour and the second half in full ink.

**Pages**

| Route | What it does |
|---|---|
| `/` | Hero, latest release, selected work, stack by layer, contact. |
| `/changelog` | Every release, newest first, with tagged entries. Education at the end. |
| `/work` and `/work/[slug]` | Case studies, written in MDX. |
| `/resume` | A one-page résumé rendered from the same data, with a print stylesheet and a "Save as PDF" button. |
| `/resume.json` | The same data as JSON. |
| Not found | A 404 that stays in voice. |

Optional pages, decided in the interview: `/notes` (short MDX posts), `/about`, `/uses`.

**Case studies** all follow one structure, in 400 to 700 words:

1. Title and path line.
2. Facts row: my role, the period, the stack, and a confidentiality note where details are generalised.
3. Context: the situation and the constraint that made it hard.
4. Decision: what I chose, the options I rejected, and why.
5. How it works: one simple diagram and a few sentences.
6. Trade-offs: what the choice cost.
7. Result: measured if I gave you numbers, described if not.
8. Next: what I would change or do next.

**Visual system**

- Layout: one column, 60 to 72 characters wide, left-aligned, with generous vertical spacing. On wide screens a narrow left margin holds version numbers and dates. On phones they sit above the entry.
- Type: one sans for reading and one mono for versions, dates, tags, path lines and navigation. The default pairing is IBM Plex Sans with IBM Plex Mono, loaded through `next/font`.
- Colour: paper-and-ink neutrals plus one accent. The four tags get four muted colours and always show their word, so colour is never the only signal. Light and dark themes follow the system setting. All text meets WCAG AA contrast in both.
- Motion: nearly none. Hover and focus transitions under 200ms, and nothing animates on load or scroll. Everything stops under `prefers-reduced-motion`.
- Images: none required. The design has to look finished with text alone, because I may have no screenshots I'm allowed to show. Draw case-study diagrams with HTML and CSS or inline SVG.

**Three small details that carry the concept**

1. A version pill in the header that shows the current version and links to the changelog.
2. A build stamp in the footer: the deploy date and short commit hash, read at build time.
3. `/resume.json`, with a one-line `curl` hint in the footer. One typed source feeds the pages, the print résumé, the JSON and the social image.

**Leave out:** terminal emulators, IDE or desktop clones, 3D, particles, bento grids, typing effects, skill bars or percentages, logo walls, gradient blobs, glass effects, stock illustrations, carousels, scroll hijacking and loading screens.

## 4. Templates to learn from

These are popular open-source portfolio templates worth learning from. Star counts are from GitHub on 4 December 2026. Borrow the pattern named in the last column. Don't copy their code, layout or visual identity, because my design is section 3. If you do reuse code, follow that repository's licence.

| Repository | Stars | Borrow |
|---|---|---|
| `leerob/next-mdx-blog` | 7.6k | The closest match to my stack (Next.js, `@next/mdx`, Tailwind, TypeScript). Content-first pages with almost no chrome. |
| `BartoszJarocki/cv` | 9.7k | One typed data file drives a print-friendly CV. This is the model for `/resume`. |
| `magicuidesign/portfolio` | 1.6k | A whole site editable from a single config file. |
| `ncdai/chanhdai.com` | 2.4k | Thorough SEO and sharing: JSON-LD, sitemap, robots, generated social images, spam-protected email, `/llms.txt`. |
| `once-ui-system/magic-portfolio` | 1.4k | MDX project pages and a deliberately calm design without heavy animation. |
| `randifajar/developer-portfolio` | 450 | A backend engineer's portfolio. Content validated at build time, records marked public or sanitized, and one `check` command as the release gate. |
| `timlrx/tailwind-nextjs-starter-blog` | 10.6k | MDX blog conventions: frontmatter, tags, code blocks. Only relevant if Notes is in scope. |
| `bchiang7/v4` | 8.3k | The most-copied developer portfolio: an experience list by role and an archive table of everything built. Layout ideas only. |

For more examples, browse `emmabostian/developer-portfolios` (27.9k stars).

## 5. Stack and engineering rules

**Stack:** Next.js (App Router), React, TypeScript, Tailwind CSS, and MDX through `@next/mdx`.

- **Scaffold fresh.** Run `create-next-app@latest` in this folder, with pnpm if it is installed. It accepts a folder that contains only `docs/`. Check `--help` first, then choose TypeScript, Tailwind, the App Router, a `src/` directory, a linter and `AGENTS.md`.
- **Use the versions the scaffold installs.** On 4 December 2026 that meant Next.js 16.5, React 19.3 and Tailwind 4.3. Don't pin older versions from memory, and don't move to a newer TypeScript major than the scaffold chose.
- **Read before you write.** The scaffold creates `AGENTS.md`, which points to version-matched docs in `node_modules/next/dist/docs/`. Read the guides for whatever you're about to touch: MDX, metadata, fonts, route handlers, static generation. The installed Next.js differs from what you remember.
- **MDX.** Use `@next/mdx`. Don't use `next-mdx-remote`, whose repository is archived, or Contentlayer, which has not shipped since 2023.
- **Content is data.** Structured content (profile, releases, skills, education) lives in typed modules under `src/content/` and is parsed with Zod on import, so a malformed entry fails the build. Long-form content (case studies, notes) is MDX with typed metadata. Every release entry and case study has a status (draft or published) and a visibility (public, sanitized or private), and only published, non-private items are built. Pages, the résumé, the JSON and the social image all read from this one source. Editing content should never mean editing a component.
- **Static by default.** Every page is statically generated. Use Server Components, with a Client Component only where the browser is needed.
- **Few dependencies.** Start from the framework, Tailwind, `@next/mdx` and Zod. Add a component library, animation library or icon pack only if you can justify it in one line in the README.
- **Tokens first.** Tailwind 4 is configured in CSS. Define colours, type scale and spacing as theme tokens before you build any component, and use them everywhere.
- **Accessible.** WCAG 2.2 AA: semantic HTML, a skip link, visible focus, labelled controls, checked contrast and reduced-motion support.
- **Shareable.** Per-page metadata, canonical URLs from a `SITE_URL` variable, a generated social image in the site's style, a sitemap, robots rules and JSON-LD for a person. Add RSS only if Notes exists.
- **One gate.** A single `check` script runs lint, type-check, content validation, unit tests and a production build. A Playwright smoke test opens every route against the production build, fails on console errors and runs an axe accessibility scan. GitHub Actions runs both on every push.
- **The repository is part of the portfolio.** Write a README (what this is, how to run it, how to edit content, what the checks are), short decision records in `docs/adr/` for the three to five real decisions you make, a `CHANGELOG.md` for the site itself, and small commits with clear messages.

## 6. Interview

Ask before you build. The rules:

- Take one area per turn, with at most four questions.
- Give me a draft or options to react to. Don't ask open-ended taste questions.
- Every question below has a default. I can answer "default" to one question or to a whole area.
- Don't ask anything sections 1 to 5 already answer.
- If I say "quick", ask only the starred questions and apply the defaults to the rest.
- After each area, repeat my answers back in one line.

**A. Goal and direction**

1. ★ What should the site get me in the next six months: a full-time role, freelance clients, or both? (Default: a full-time role, open to freelance.)
2. ★ What do I want more of in my next role: backend and real-time systems, product-focused full-stack work, or leading a team's technical direction? (Default: backend-leaning full-stack.)
3. Who is reading: Philippine companies, international remote teams, or both? This decides whether local terms such as PhilHealth and Maya need a few words of explanation. (Default: both, with local terms explained.)
4. What one action should a visitor take: email me, message me on LinkedIn, book a call, or open the résumé? (Default: email, with the résumé as the second button.)

**B. Positioning and voice**

1. ★ Give me your read of my profile and three headline options, then let me pick or edit. Include these two: "Full-stack developer who owns the parts that have to work: real-time calls, payments, access control and the release pipeline." and "I build for the moment things go wrong: the dropped call, the retried payment, the bad deploy."
2. Voice: plain and direct, warm, or a little dry humour? (Default: plain and direct.)
3. How should the site handle "junior"? (Default: show my exact title in the changelog, keep it out of the headline, and let the work show the scope.)
4. ★ I'm currently employed. May the site say I'm open to roles? (Default: no availability line.)

**C. Naming and confidentiality**

1. ★ May the site name my two employers and the freelance client? My résumé does, but the site is public. (Default: name the employers, and describe the work in general terms.)
2. ★ What has to stay out for the healthcare platform and the ERP system: screenshots, internal system names, architecture details, third-party names such as PhilHealth and Maya, anything else? (Default: treat both as sanitized. No screenshots, internal names, or patient and customer data, and third parties described generically until I confirm they can be named.)
3. ★ Do I have real numbers I'm allowed to share, such as response times, bundle size before and after, deploy time, module counts, test counts or user counts? (Default: none. Describe outcomes in words.)
4. Show me your proposed version numbers and tags for the changelog and let me correct them.

**D. Case studies**

1. ★ Which three or four pieces of work could I talk about for twenty minutes in an interview? Candidates: teleconsultation with dropped-call recovery; idempotent subscription billing; zero-downtime releases with rollback; the layered architecture standard for the Go backend; security practices on a healthcare platform; real-time collaborative sales quotations; SRRV's three-tier RBAC and optimistic UI; the inventory PWA's AI assistant; Duewise's offline-first design. (Default: teleconsultation, billing, releases and one side project.)
2. For each one I choose, ask me three things: the hardest decision, the option I rejected and why, and what changed afterwards. Draft the rest from section 2.
3. Show me a drafted path line for each and let me confirm, fix or strike it.
4. Which side projects have a public repository, a live demo or screenshots I can show? (Default: link nothing until I give you a URL.)

**E. Design**

1. Is there anything in section 3 I want changed before you start? (Default: build it as written.)
2. Theme: follow the system setting with no toggle, add a toggle, light only, or dark only? (Default: follow the system with no toggle, which needs no client-side script.)
3. Propose three accent colours with their light and dark values and contrast ratios, and let me pick. (Default: your first recommendation.)
4. Type: IBM Plex Sans with IBM Plex Mono, Geist with Geist Mono, or a serif such as Newsreader with JetBrains Mono? (Default: IBM Plex.)

**F. Pages and features**

1. Pages beyond Home, Work, Changelog and Résumé: Notes, About, Uses? (Default: none at launch. Add Notes only if I commit to three posts, because an empty blog looks worse than no blog.)
2. Contact: an email link, or a form with server-side validation and rate limiting? (Default: an email link protected from scrapers, plus LinkedIn and GitHub.)
3. Small extras, any of: the build stamp, `/resume.json`, `/llms.txt`, a command palette. (Default: the build stamp and `/resume.json`.)
4. Analytics: none, or a privacy-friendly counter that needs no cookie banner? (Default: none at launch.)

**G. Delivery**

1. ★ Hosting: Vercel, Cloudflare, or my own AWS EC2 behind nginx? (Default: Vercel's free tier. Self-hosting would show off my deployment work, but it costs money and upkeep.)
2. Do I have a domain? (Default: no. Read the site URL from `SITE_URL` so a domain can be added later.)
3. ★ Should the repository be public? (Default: yes, because the code, tests, CI and decision records are part of the portfolio.)
4. Should the README say the site was built with an AI coding agent from a written brief? (Default: yes. Spec-driven, AI-assisted work is on my résumé, and this file and the brief sit in `docs/`.)

**H. Assets and launch**

1. Which of these can I give you: a headshot, a monogram preference, screenshots of side projects, a PDF résumé without my phone number? (Default: none. Generate a monogram favicon and a typographic social image.)
2. Résumé: the print-friendly `/resume` page only, or a PDF download as well? (Default: `/resume` with a "Save as PDF" button, and no file download until I supply one.)
3. Is there anything that must never appear on the site? (Default: my phone number, my street address and anything marked private.)

## 7. Content rules

- **Only true things.** Don't invent employers, dates, numbers, testimonials, links, screenshots or blog posts. Where a page needs something I haven't given you, write `TODO(content): what is needed`, mark that item as a draft so it stays out of the build, and keep a list.
- **No number without a source.** Use a figure only if it is in section 2 or I gave it to you. Otherwise describe the outcome in words.
- **Plain voice.** First person, plain verbs, one fact per sentence. Leave out words like passionate, seasoned and results-driven. Rewrite résumé bullets instead of pasting them. Explain a local term in a few words the first time it appears, and ask me if you aren't sure what one means.
- **Exact seniority.** My title stays what it is, and my experience is never rounded up. Keep the phrase "longest-tenured" off the site, because it reads as a comment on my employer's turnover. Show the scope as facts.
- **Credit honestly.** Where section 2 says "co-developed", the site says so too.
- **Security wording.** Describe practices I introduced, never gaps found at an employer. Keep "HIPAA-aligned" exactly as written, and never say compliant or certified. Don't imply that a third party endorses me.
- **Confidentiality.** Apply my answers from interview area C. Employer work defaults to sanitized. Private items never reach the built site, including the JSON.
- **Privacy.** Publish my email, GitHub and LinkedIn. Never publish my phone number or street address.

## 8. How to work

- **Brief first.** After the interview, write `docs/brief.md`: my answers, every default you applied, the changelog mapping, the chosen case studies with their path lines, and the open `TODO(content)` list. Wait for my approval.
- **One page before the rest.** Build the home page with real content, run it and show me: screenshots at 360px and 1280px in light and dark if you can take them, otherwise the local URL. Then wait. This is the cheapest moment to change direction.
- **Then milestones,** with a commit after each: changelog, case studies, résumé page and JSON, SEO and sharing, tests and CI, README and decision records.
- **Look at your own work.** Open each page in a browser at phone and desktop widths, in both themes, before you call it done.
- **Ask when the choice is mine:** content, taste, money, or anything public. Otherwise take the simpler option and note it in the brief.
- **Nothing public without asking.** Don't push, deploy, create accounts or buy anything until I say so.
- **Say what happened.** If a check fails, or you skipped or could not verify something, tell me plainly.

## 9. Done means

- The `check` script passes: lint, type-check, content validation, unit tests and production build.
- The Playwright smoke test passes on every route, with no console errors and no serious accessibility violations.
- Every page works at 360px and 1280px, in both themes, by keyboard alone, with focus always visible.
- Every page is readable with JavaScript turned off, and every link resolves.
- `/resume` prints to one clean page, two at most.
- No `TODO(content)` appears on a published page. Anything still open is listed in your report.
- Lighthouse on mobile scores 95 or more in all four categories, or you tell me you couldn't measure it.
- You give me a hand-over note: what you built, the decisions you made and where they are recorded, what still needs my input, how I add a release or a case study, and how to deploy.
