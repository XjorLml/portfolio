# Portfolio brief

Status: **draft, waiting for approval** · 4 Dec 2026
Source: `docs/portfolio-prompt.md` plus the interview. Where they disagree, the interview wins.
Amended 5 Dec 2026: the look changed. See the Look line in section 3, and section 8.
Amended 5 Dec 2026: projects come first and the case studies are archived for now. See section 9.
Amended 5 Dec 2026: the site opens in the light theme every time. See the themes line in section 1.
Amended 5 Dec 2026: the site becomes one long page plus a résumé page. See section 10.
Amended 7 Dec 2026: the site in `src/` now follows the mockup. See section 11.
Amended 7 Dec 2026: the résumé moves onto the one page. See section 12.
Amended 7 Dec 2026: the Stack becomes a carousel of icons. See section 13.

## 1. Baseline: what ships first

**Pages**

- `/`: hero, current role, three projects, stack, contact (was "three selected works", see section 9). Since 5 Dec 2026 `/` holds the whole site, see section 10.
- `/experience`: both roles with tagged entries, then education (now a section of `/`, see section 10)
- `/projects`: one preview per side project (was `/work`: "five short case studies, then the side projects", see section 9; now a section of `/`, see section 10)
- `/work/[slug]`: one case study each (archived for now, see section 9)
- `/resume`: one printable page with a "Save as PDF" button
- `/resume.json`: the same data as JSON
- `/about`: a short page in your voice (now a section of `/`, see section 10)
- A 404 page

**Basics**

- Static pages, readable on phone and desktop.
- Light and dark themes. The site opens in light every time, whatever the system setting, and a toggle switches to dark. A switch to dark lasts for that visit only. (Changed 5 Dec 2026 from "The site follows your system and adds a toggle.")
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
- Subtle scroll fade-in (open question since 5 Dec 2026, see section 8)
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
- **Look:** anime-inspired, after Sakuga VFX: white paper, indigo ink, hard lavender shadows, one pink accent, and controls that react when you press them. All text passes AA in both themes. Changed on 5 Dec 2026 from "one text column, IBM Plex Sans + Mono, vermilion accent". See section 8.
- **Hosting:** Vercel free tier, public repository, no domain yet (`SITE_URL`), no analytics.
- **README:** says the site was built with an AI coding agent from a written brief.

## 4. Home page

Replaced on 5 Dec 2026 by the one-page layout in section 10. The sketch below is the earlier home page, kept as a record.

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

## 8. Theme change · 5 Dec 2026

You asked for an anime-inspired theme, with the Sakuga VFX gallery (https://sakuga-vfx.vercel.app/gallery/) as the main reference. It replaces the Look line in section 3. Nothing else in this brief changes: the pages, the wording, the content and the tagged timeline stay as they are.

**See it.** Open `docs/design-reference.html` in a browser and press things. It shows every page in the new theme with the site's real wording, and its Tokens screen lists the values. `docs/portfolio-prompt.md` has the rules (section 3) and how to build the reactions (section 5).

**What changes in the site**

- Tokens: the colours, outline weights, radii and the hard shadow in `src/app/globals.css`, in both themes.
- Type: Nunito for headings, buttons and tags, and Inter for reading, in place of IBM Plex. Mono stays for code only.
- Tags: told apart by fill (solid, outline, lavender, pink) in place of four colours. The word always shows.
- Cards: a thick outline and shadow for the two roles, a thin line for everything else, a dashed line for education.
- Path lines: a round arrow button sits between the two halves and plays the line as a short reaction. Archived with the case studies (section 9).
- Reactions: "Email me" gets the full impact. Every other link, and the theme button, gets a small squash and three wedges. Nothing moves until it is pressed, the site works with JavaScript off, and every effect is dropped under reduced motion.
- One new dependency: the Sakuga VFX button file (MIT), copied into `public/sakuga-vfx/` and credited in the footer and the README.
- The résumé page stays plain and light so it prints cleanly.

**Still yours to decide**

1. Scroll fade-in (section 2). The new theme's rule is that nothing animates on load or on scroll. Recommended: drop it.
2. A tag filter on the Experience page. It is in the mockup, marked optional, and it adds the Sakuga tabs file. Recommended: decide after you've tried it.
3. Accent and typeface. The mockup's switches show sakura pink, tangerine and mint, and Nunito, Figtree and Plus Jakarta Sans. Default: sakura pink, and Nunito with Inter.

**Where it stands.** The mockup and the prompt are updated. The site in `src/` followed on 7 Dec 2026 (section 11).

## 9. Projects first · 5 Dec 2026

You asked for the site to focus on your projects, with a preview of each (its links, a summary and a description of the app), and for the case studies to be archived for now.

**Archived, not deleted**

- The five case studies in section 5. Their content stays in `src/content/work/`, marked as drafts, so no case-study page is built and nothing links to one.
- The path lines, and the reaction that plays them, go with the case studies.
- The mockup keeps one case-study screen, labelled archived, so they can come back unchanged.

**What changes in the site**

- The Work page becomes Projects, at `/projects`, and the nav says Projects.
- Each project gets one preview card: a one-line summary, a description of the app, its links, how it is built, and the stack. Newest first.
- On the home page, "Selected work" becomes "Projects": three short cards that lead to the Projects page. (Replaced by section 10: the full previews sit on the main page.)
- A project can carry links (a repository, a demo or a download). A link shows only when there is a URL for it.
- The wording is rearranged from the entries already in `src/content/projects.ts`. Nothing new is claimed.

This replaces the SELECTED WORK block in section 4 and the case-study table in section 5 for now.

**Needed from you**

1. The links. For Duewise: a repository, and a download if there is one. For the Inventory PWA: a repository, and a live demo if there is one. For SRRV: whether anything public can be linked. The mockup assumes not, because the client is not named.
2. Screenshots, if you want one at the top of each preview. The cards are designed to work without them.

**Where it stands.** The mockup is updated. The site in `src/` followed on 7 Dec 2026 (section 11).

## 10. One page · 5 Dec 2026

You asked for the site as one long scrolling page, with the nav jumping to sections.

**See it.** Open `docs/design-reference.html`. The first screen is the whole site. Press a nav link, or scroll and watch the header.

**What changes in the site**

- `/` holds everything, in this order: hero and current role, Projects, Experience, About, then Stack and Contact.
- `/projects`, `/experience` and `/about` stop being pages. Each becomes a section of `/` with its own address: `/#projects`, `/#experience` and `/#about`. If any of the old addresses has been published, it redirects to its section.
- `/resume` stays a page of its own, so it still prints to one A4 page. `/resume.json` and the 404 page stay too.
- The nav reads Projects, Experience, About, Résumé. The first three jump to a section. Your name leads to the top, and so does "Back to top" in the footer.
- The header stays in view as you scroll and marks the section you are in. On a phone only the row of links stays.
- The three short project cards on the home page go. The full previews from section 9 take their place.
- Card weights: the thick outline and shadow go to the current-role card in the hero and to each project preview. The two roles in the Experience section drop to a thin line, so the projects stand out. (Section 8 gave the thick outline to the two roles.)
- A jump scrolls smoothly, and at once under reduced motion. Nothing else moves on scroll, so the rule in section 8 holds.

This replaces the page list in section 1 and the sketch in section 4.

**Still yours to decide**

1. Whether Contact gets its own nav link. Four links fill a phone's width, so a fifth would wrap to a second row. The mockup leaves it out, because "Email me" is at the top of the page.

**Where it stands.** The mockup and the prompt are updated. The site in `src/` followed on 7 Dec 2026 (section 11).

## 11. The site follows the mockup · 7 Dec 2026

You asked for what the mockup shows to be built into the site. Sections 8, 9 and 10 are now in `src/`.

**What was built**

- `/` is the one page: hero and current role, Projects, Experience, About, then Stack and Contact. `/resume` is the only other page.
- The look from section 8, in light and dark. The site opens light on every visit, and a switch to dark lasts for that visit.
- The six additions from the mockup are all on: a path line on each project, dotted shadows on the big cards, speed lines behind the current-role card, the tag filter in Experience, the Copy address button, and the title cards on section headings.
- The reactions. "Email me" gets the full impact. Every other link, the theme button, the path lines and the copy button get the small ones. All of them are dropped under reduced motion, and the page works with scripting off.
- The résumé page uses shorter bullets for each role and one paragraph for each project, so it prints on one A4 page.
- `/projects`, `/experience`, `/about`, `/contact`, `/work` and `/work/…` redirect to their sections. The redirects are temporary, because the case studies are meant to return at `/work`.
- The `/experience` and `/work` pages are removed. They are in git history. The case-study texts stay in `src/content/work/`, as drafts.

**What is missing shows only in development**

- A project link without an address shows as a dashed "link needed" pill when you run the site locally. The published site leaves it out.
- About has no text yet. Locally it shows a dashed TODO box. The published site leaves out the section and its nav link until `src/content/about.ts` has text.

**Still yours to decide**

1. The project links (section 9, item 1).
2. The three path lines on the projects. I wrote them, and each must be literally true of the app: "no signal → the reminder still fires", "a save fails → the change undoes itself", "stock runs low → it's on the list".
3. The About text.
4. The items left open in sections 8 and 10: scroll fade-in, accent and typeface, and a Contact link in the nav.

**Not built.** Tests and CI. The repository had neither before this change.

## 12. The résumé joins the page · 7 Dec 2026

You asked for the résumé to move onto the long page, so every nav link behaves the same way, and for the mockup to change first.

**See it.** Open `docs/design-reference.html` and press Résumé in the nav.

**What changes**

- The résumé is the last section of `/`, after Stack and Contact. Its address is `/#resume`. It was a page of its own.
- Every nav link now jumps to a section. No link opens another page.
- The section has a heading, one line, the "Save as PDF" button and the sheet. The sheet itself is unchanged: plain, light in both themes, no phone number and no street address.
- Printing the page prints only the sheet, on one A4 page. So "Save as PDF" still gives the one-page résumé.
- `/resume` redirects to `/#resume`. `/resume.json` stays.

This replaces the `/resume` line in section 10 and in section 11.

**Why it sits last.** The sheet repeats the experience, projects and skills that are already on the page. At the end it reads as the one-sheet summary, and the nav order still matches the page order. Placed after About, it would sit right above the Stack table and repeat it.

**Still yours to decide**

1. Where the section sits: last (the mockup), or straight after About.

**Where it stands.** The mockup and the prompt are updated. The site in `src/` is not: it still has `/resume` as a page.

## 13. The Stack becomes a carousel · 7 Dec 2026

You asked for a carousel of the stack, using each item's icon.

**See it.** Open `docs/design-reference.html#stack`. Press the arrows, or swipe.

**What changes**

- The Stack table goes. In its place is one strip of icons in the résumé's five groups: Languages, Frontend, Backend, Database, Tools. The name sits under every icon.
- Stack takes the full width, and Contact moves below it. They used to sit side by side.
- It moves when you move it: two arrow buttons, a swipe, or the arrow keys once the strip has focus. With scripting off it is a plain strip you can scroll.
- Icons are drawn in the ink colour, not in brand colours. Several brand colours are black or near it and would vanish in the dark theme, and the theme has one accent.
- The grouped text list is still on the page, in the résumé sheet.

**Where the icons come from.** Simple Icons, which is CC0. 24 of the 34 items have an icon there. The other ten are lettered tiles:

- C#, SQL Server, Playwright and AWS were withdrawn from that set at their owners' request.
- SQL, GORM, RESTful APIs, WebSocket, Server-Sent Events and Agile/Scrum are not brands.

**Still yours to decide**

1. Pressed or Auto. The mockup has a Carousel switch. Auto makes the strip drift on its own, with a pause button, and it waits while hovered or focused. It breaks the rule in section 8 that nothing moves until it is pressed, so Pressed is the default. Under reduced motion it never drifts.
2. The four withdrawn brands. Lettered tiles are the safe choice. Another icon set has them, if you would rather use it.
3. Brand colours instead of ink.

**Where it stands.** The mockup and the prompt are updated. The site in `src/` is not.
