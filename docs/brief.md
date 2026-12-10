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
Amended 7 Dec 2026: the Stack carousel plays on its own, in seven groups. See section 14.
Amended 7 Dec 2026: the Education cards carry each school's seal. See section 15.
Amended 7 Dec 2026: the résumé leaves the page and becomes a PDF download. See section 16.
Amended 8 Dec 2026: the site's effects come from its own library, `src/vfx/`. See section 17.
Amended 8 Dec 2026: the UI review's findings are fixed, and the carousel, the seals and the résumé download are built. See section 18.
Amended 8 Dec 2026: three small responses are added where a press gave none. See section 19.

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
- One new dependency: the Sakuga VFX button file (MIT), copied into `public/sakuga-vfx/` and credited in the footer and the README. (Replaced on 8 Dec 2026 by the site's own library, see section 17.)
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

**Where it stands.** The mockup and the prompt are updated. The site in `src/` is not. Built on 8 Dec 2026: see section 18.

## 14. The Stack plays on its own, in seven groups · 7 Dec 2026

You asked for the Stack carousel to play on its own, and for its items to be split into Languages, Frontend, Backend, Testing/automation, Deployment and Tools.

**See it.** Open `docs/design-reference.html#stack`.

**What changes**

- Auto is now the default. The strip drifts at about 28px a second and loops. A pause button sits beside the arrows. It stops while the pointer is on it or it has focus, and the arrows, a swipe and the arrow keys still move it. Under reduced motion it never drifts. This settles question 1 in section 13. The Stack is now the one thing on the page that moves without being pressed, which is an exception to the rule in section 8.
- Seven groups instead of five. Your six, plus Database:

| Group | Items |
|---|---|
| Languages | TypeScript, JavaScript, Go, C#, SQL |
| Frontend | React, Next.js, .NET Framework, Material UI, Tailwind CSS, React Query |
| Backend | Gin, GORM, Node.js, Express.js, RESTful APIs, WebSocket, WebRTC, Server-Sent Events |
| Database | SQL Server, MySQL, Supabase, Redis |
| Testing & automation | Vitest, Playwright, GitHub Actions |
| Deployment | AWS (EC2, S3, RDS), nginx, pm2 |
| Tools | Git, GitHub, Postman, Trello, Agile/Scrum |

**Why Database stays.** Your list had no place for the four databases. Folding them into Backend would make that group twelve items long.

**Not changed.** The résumé sheet keeps the five groups from your résumé. When this is built, the carousel's grouping lives beside the résumé's in `src/content/profile.ts`.

**Still yours to decide**

1. More testing items. Your projects also name xUnit, Jest and React Testing Library, and your role names Go's testing package. Testing & automation has three items without them.
2. Agile/Scrum is a way of working, not a tool. It could move into the About text, or the group could be called "Tools & process".

**Where it stands.** The mockup and the prompt are updated. The site in `src/` is not. Built on 8 Dec 2026: see section 18.

## 15. School seals on Education · 7 Dec 2026

You asked for each school's logo on its Education card.

**See it.** Open `docs/design-reference.html#experience` and scroll to Education.

**What changes**

- Each Education card has its school's seal on the left, beside the qualification and the school's name.
- The seals keep their own colours, on a white tile in both themes. The NU navy and the PUP maroon would sink into the dark page otherwise. The tile matches the Stack tiles in size and corner.
- The school's name sits right beside its seal, so screen readers skip the image.
- The files are `public/schools/national-university.svg` and `public/schools/pup.svg`.

**Where the seals come from.** Wikimedia Commons, both marked public domain: `NU_shield.svg` (a trace of the NU seal) and `Polytechnic_University_of_the_Philippines.svg` (the official PUP seal, from the National Historical Commission's register; Commons flags it as an insignia). I removed the editor comments and the doctype and changed nothing else.

**Not changed.** The résumé sheet stays plain, with no seals.

**Still yours to decide**

1. NU's seal on Commons was redrawn by a Wikimedia contributor, not issued by the school. If you have the school's own file, it can replace this one at the same path.

**Where it stands.** The mockup, the prompt and the two files in `public/schools/` are updated. The Education cards in `src/` are not. Built on 8 Dec 2026: see section 18.

## 16. The résumé becomes a download · 7 Dec 2026

You asked for the résumé preview to come off the page, for a download button in the hero showing a down icon then the word Résumé, and for Résumé to leave the nav.

**See it.** Open `docs/design-reference.html`. The hero's second button is now a down icon and the word Résumé. The Résumé PDF tab in the top bar shows what the file holds.

**What changes**

- The Résumé section is gone. The page ends with Stack and Contact. This replaces section 12.
- The hero button downloads `/resume.pdf` as `Lemnuel-Lumaban-Resume.pdf`. Screen readers hear "Download Résumé".
- Résumé leaves the nav, which keeps Projects, Experience and About.
- The PDF is the same one-page A4 sheet as before, with no phone number and no street address. `public/resume.pdf` was printed from the mockup, so the button works now.
- When this is built, the PDF is made at build time from the same data, so it cannot fall out of date. `/resume` redirects to `/resume.pdf`.
- "Save as PDF" and the rule that printing the page prints the sheet are gone from the site.

**Where it stands.** The mockup, the prompt and `public/resume.pdf` are updated. The site in `src/` is not: it still has `/resume` as a page. Built on 8 Dec 2026: see section 18. The PDF is now printed by a script, not at build time, and `/resume` stays as the page it is printed from.

## 17. The site runs on its own effects library · 8 Dec 2026

You asked for a library of effects of your own, grown from Sakuga VFX, that you can use and change freely. Then you asked for the site to use it.

**See it.** Run the site locally and open `/vfx`. That page lists every effect with a control for each setting. It exists in development only.

**What changes**

- `src/vfx/` is the library: 26 effects with typed settings, six palettes, seven ready-made reactions and a press that squashes a control on a spring. Thirteen effects began as Sakuga's and thirteen are new. Its `README.md` says how to use it.
- The site's reactions in `src/reactions/` are built on it. The two Sakuga files in `public/sakuga-vfx/` are gone, and no page loads a Sakuga script.
- Nothing a reader sees is meant to change. Each reaction was compared with the old one frame by frame, in both themes.
- Two controls were Sakuga components and are now the site's own: the tag filter in Experience (real buttons, in `src/components/tabs.tsx`) and "Save as PDF" (a plain button with the small reaction).
- The sound-effect words are still Sakuga's lettering, kept as data in `src/reactions/words.ts`, so they look the same on every device.
- The effects still load after the page is usable. They come to about 22 KB compressed, in two files. Before, the two Sakuga files came to about 38 KB compressed.
- The licence travels with the code: `src/vfx/LICENSE` is the Sakuga VFX licence. The footer and the README still credit it.

This replaces "Use the real files" and "Load it as a plain script" in section 5 of the prompt, and the dependency line in section 8.

**Not changed.** The mockup still runs on the Sakuga files in `docs/vendor/sakuga-vfx/`. It is one HTML file and cannot load a TypeScript library.

**Still yours to decide**

1. Whether the site should use any of the thirteen new effects. Today it uses only the ones it already had.

**Where it stands.** Built in `src/`. Lint, types and the production build pass. There are still no automated tests.

## 18. The UI review and its fixes · 8 Dec 2026

You asked for a review of the design under eleven headings, and then for every finding to be fixed, in the mockup first and then in the site. The review is `docs/ui-review.md`: 32 findings and eight questions for you. Your answers: fix the headline size, build the missing parts into the site, add a Contact link to the nav, put a play icon on the path button, make section titles lilac in the dark theme, keep pink for Security only, leave the project links and the footer credit alone, and print the résumé PDF with a script.

**See it.** Open `docs/ui-review-captures/index.html` for before and after, side by side, in both themes at 360px and 1280px. It stays on this computer, because the captures show your name and address. Or open `docs/design-reference.html`, or run the site.

**What changes**

- Sizes. The headline is 54px and section titles 40px on wide screens. They were stuck at their phone sizes, because the rule that enlarged them never took effect. On phones a section title is 30px, so it no longer rivals the 36px headline. Thirteen text sizes became ten, each a named token, and the smallest is 13px.
- What a shadow means. A solid shadow means "press this". Things that are only printed get the dotted screentone: the cards as before, and now the stamps and the section titles too. The nav link for the section you are in gets a tinted fill and no shadow. The résumé sheet has no shadow.
- Controls. Pills and round buttons have an outline that reaches 3:1 against the page. Under the pointer a button's shadow turns violet, and while pressed its fill changes. Neither moves, so both hold under reduced motion. On a touch screen pills and round buttons are 44px tall.
- The header. It is one row from 672px. Below that it is two tidy rows, and only the row of links stays stuck. The nav gains Contact. A link is marked only while its section is under the header, so nothing is marked in the hero or in Stack.
- Jumps and focus. A nav jump, and a control reached with Tab, land clear of the stuck header.
- The filter in Experience. The tabs fit a 320px phone: the box takes the row and the tabs share it. A tab keeps its width when chosen. Its focus ring sits inside it, where the outline cannot hide it. A filter no longer hides Education.
- Layout. The hero and the project cards split their two columns the same way, and a project card splits only from 928px. Every card holds its text the same distance from its edge.
- A spacing scale of ten steps, from 0.25rem to 3.5rem. Margins, paddings and gaps between parts moved onto it: 77 values in the site. Seven moved by 4px and the rest by 2.4px or less. The values inside small parts (chips, tags, stamps, buttons) are unchanged. This went in last. `docs/ui-review-captures/undo-spacing-scale.patch` takes only this step back out.
- Colour. Link underlines are violet, and thicker under the pointer. Body text is a weight lighter in the dark theme. Section titles sit on a lilac band in dark, not a white one. Pink is now only the Security tag and the wedges of a reaction.
- Icons. Every arrow is drawn, so it looks the same in any font. The theme button shows a sun in light and a moon in dark, is named "Dark theme", and tells a screen reader whether it is on. The path button carries a play triangle.
- Small fixes. The copy reaction stays off the address and inside its card. The name steps aside while the skip link shows. The header, the skip link and the effects canvas take their layers from named tokens.
- New tokens: `--edge`, `--title-bg`, `--title-ink`, `--text-head`, `--text-prose`, `--text-list`, `--text-meta`, `--bw-sm`, `--r-chip`, `--shadow-xs`, `--shadow-hover`, `--shadow-sm-hover`, `--tone`, `--inset`, `--split`, `--tap`, `--name-row`, `--header-h`, `--s-1` to `--s-10` and four `--z-` layers. The mockup's Tokens screen lists them.

**Built into the site.** These were in the mockup only (sections 13 to 16).

- The Stack carousel, in seven groups. It drifts, waits under the pointer or focus, pauses, steps with the arrows and loops. It never drifts under reduced motion, and it is a plain scroller with scripting off. The icons are one cached file, `/stack-icons.svg`, so the page does not carry 43 KB of drawings.
- Contact is a section of its own, after Stack.
- Each Education card carries its school's seal.
- The hero's Résumé button downloads `/resume.pdf`. The Résumé nav link and "Save as PDF" are gone.

**Changed from section 16.** The PDF is not made at build time, and `/resume` does not redirect. `/resume` stays as a page nothing links to, kept out of search, and `pnpm resume:pdf` prints it to `public/resume.pdf`. The script builds the site, prints with headless Chrome and fails unless the result is one page. It has been run once, so the PDF now comes from the site's data.

**Not changed**

- The project links. You are handling them.
- The footer credit.
- In the mockup, a filter tab has no hover fill. The mockup's tabs are the Sakuga component, which cannot style one tab apart from the selected one. The site's tabs have it.
- The mockup has no skip link, so that fix is in the site only.
- The About link shows in the nav only when About has text. Until then the published nav is Projects, Experience and Contact.

**Still yours to decide**

1. The project links, as above.
2. When to run `pnpm resume:pdf`. It is not part of the build, so run it after the résumé's content changes. It could join a CI job later; that job would need Chrome.
3. Whether to keep the spacing scale. If the page looked better before, apply the patch above.
4. The open questions in sections 13 to 15 still stand: the four lettered brands, brand colours, the testing items, where Agile/Scrum belongs, and NU's seal.

**Where it stands.** The mockup and the site are both changed, and the prompt and the README follow. Lint, types and the production build pass. The built site was checked in headless Chrome at eight widths from 320px to 1920px, in both themes, with reduced motion and with scripting off. There are still no automated tests. Nothing is committed.

## 19. Three more micro-interactions · 8 Dec 2026

You asked whether the project has micro-interactions, and for some to be added where they would be useful.

**It already has them.** Every control answers a press, and section 10 of `docs/ui-review.md` lists each one with its timing:

- Any link or button squashes while held and throws three wedges when pressed. "Email me" gets the full impact with ドン.
- The theme button adds a glint, and its icon and pressed state change at once.
- A path button strikes the problem through and lands the outcome with one word.
- Copy address says "Copied" and gets カチッ.
- A filter tab rises, and the raised tab slides over and lands.
- A nav link scrolls the page and stays marked until it arrives.
- The Stack drifts, and waits under the pointer or focus.
- Since section 18, a button's shadow turns violet under the pointer and its fill changes while pressed.

**What was missing.** Three places where the reader did something and got less than they needed.

- A jump did not show where it ended. After a nav link or "Full experience", three wedges now fly off the section's heading when the scroll settles. Ordinary scrolling never plays this, so the rule that nothing moves until you press still holds.
- A failed copy left the reader with nothing to do. The label still says "Couldn't copy", and the address is now selected, so copying it by hand is one step. A screen reader hears that it is selected.
- The squash while held was for pointers only. A control now squashes while its key holds it too: Enter, and Space on a button.

**See it.** In the mockup or the site, press Experience in the nav and watch the heading as the page stops.

**Not added.** Nothing moves on hover, and nothing plays on load or on scroll: both would break section 8. The stack tiles, the seals and the tags stay still, because a response there would say they can be pressed.

**Not changed.** The keyboard squash is in the site only. The mockup runs the Sakuga files unedited.

**Still yours to decide**

1. Whether the landing wedges earn their place. They are one call in `src/components/header-bar.tsx` (`land(id)`) and one in the mockup's `release`; removing the call removes them.

**Where it stands.** In the mockup and the site. Lint, types and the production build pass. Checked in headless Chrome: the wedges play once per jump, at the end of the heading's words, also when the page is already at the section; they do not play on plain scrolling or under reduced motion.

## 20. A Home link and a space for the portrait · 8 Dec 2026

You asked for a Home link in the nav and a space for your profile picture.

**Home**

- Home is the first link in the nav. It scrolls to the top, as your name and "Back to top" already do.
- It is the word Home when there is room (from 34rem) and a drawn house on a phone, where five words do not fit one row. A screen reader hears "Home" either way.
- The header marks Home while the hero is under it. Before this, the hero marked nothing. The Stack still marks nothing.
- A jump to Home plays no landing wedges: the top of the page has no section heading for them to fly off.

**The portrait**

- It sits above the headline: a square with rounded corners, 72px on a phone and 96px from 46rem, with an ink outline and screentone. Screentone and not a solid shadow, because it cannot be pressed.
- To add the photo, save it as `public/profile.jpg`. Nothing else needs changing. A square photo of at least 400px works best; another shape is cropped to a square from its centre. For another file name, change `photo` in `src/content/profile.ts`.
- While the file is missing, the built site shows nothing there. The mockup and `pnpm dev` show a dashed box marked "photo", so the space is visible while you work.
- The mockup reads the same file, so the photo appears in both at once.

**One thing I had to settle.** The site has four links today, and they fit one row at every width. Once About has text there are five, and the row is then too long for the smallest phones: it needs 316px and a 320px screen has 280px. There, the house is left out, because your name directly above it does the same job. In numbers: with five links the house is hidden up to 356px wide, and up to 375px on a touch screen, where the links are finger-sized. A 390px phone shows all five.

**Not changed.** The résumé PDF has no photo. The social sharing image and the site icon are as they were.

**Still yours to decide**

1. The photo itself. Until `public/profile.jpg` exists the live site has no portrait.
2. The five-link row on the smallest phones. Leaving the house out is my choice, not yours. The other ways are a row that scrolls sideways, or a shorter label somewhere (for example "Work" for Experience).
3. Whether the résumé PDF should carry the photo too. It does not, which suits most applicant-tracking software.

**Where it stands.** In the mockup and the site, with the prompt and the README following. Lint, types and the production build pass. Checked in headless Chrome on the built site and the mockup: one row of links at 320px to 1280px with four links and with five, also with a touch screen emulated; Home is marked at the top and nothing is marked in the Stack; the Home link scrolls to the top and plays no landing wedges. The portrait was checked with a stand-in image in both themes at 360px and 1280px, and the stand-in was then removed. The dashed box was checked in the mockup and under `pnpm dev`. Nothing is committed.

## 21. The portrait, drawn as a manga panel · 8 Dec 2026

You sent your photo and asked for a space in the home section for it, edited in Araki's style.

**What it is, plainly.** The picture is your photo run through a filter I wrote, not a drawing. It takes what can be taken from that style by rule: flat colour in place of skin tones, shadows filled with ink, an ink outline, hatching across the deeper shadows, coloured lips, a sunburst behind the head, and ゴゴゴ beside the panel. It does not redraw your face in his line, and no filter can. For that, the space takes any 4:5 picture: save a hand-drawn or generated one as `public/profile.jpg` and nothing else changes.

**The picture**

- `pnpm portrait` draws it from `docs/portrait/source.jpg` and writes `public/profile.jpg` (640×800, about 90 KB).
- The colours are the site's own: ink, the two violets, lavender and white. No pink: pink stays the Security colour.
- The backdrop is found by its blue and replaced with a sunburst. The suit and hair become ink, with violet where the hair shines and along the lapels.
- Your photo was not sent anywhere. The filter runs on this computer with sharp, the image library Next.js already installs.
- The source photo is in `.gitignore`, so the unedited photo does not go to the public repository. `public/profile.jpg`, the drawn one, is meant to be committed.

**The space**

- The portrait is now a manga panel above the headline, in place of the small square of section 20: 4:5, 112px wide on a phone and 160px from 46rem, cut a little out of square as a hand-ruled panel is, with an ink outline and screentone. Screentone, because it cannot be pressed.
- ゴゴゴ sits beside it in lavender. It is Sakuga's traced lettering, already in the project and unused until now, so it looks the same on every device. It does not move, and a screen reader skips it.
- The hero is about 33px taller on a wide screen than with the small square.
- Without the file, the built site still shows nothing there, and the mockup and `pnpm dev` show the dashed box in the new shape.

**Not changed.** The résumé PDF, the sharing image and the site icon have no portrait.

**Still yours to decide**

1. Whether the filter is close enough to what you had in mind. If you want a true redraw, commission or generate one and save it as `public/profile.jpg`.
2. The look. Each choice is one number in `look` at the top of `scripts/portrait.mjs`: how much of the face is in shadow (`shade`), how heavy the hatching is, how many rays.
3. ゴゴゴ. It is one `<svg>` in `src/components/home/hero.tsx` and one in the mockup; removing it removes it.
4. sharp is used through Next.js and is not listed in `package.json`. I tried to add it as a dev dependency and the session's permission check declined, so I left the dependencies alone. Adding it yourself (`pnpm add -D sharp`) would make the script independent of how Next.js installs it.

**Where it stands.** In the mockup and the site, with the prompt and the README following. Lint, types and the production build pass. Checked in headless Chrome on the built site at 320px, 360px, 760px and 1280px in the light theme and at 1280px in the dark theme, and in the mockup at 360px and 1280px: the panel and lettering fit, nothing scrolls sideways, and the picture is served at 384px and at 640px for sharper screens. The dashed box was checked in the mockup by removing the picture. Nothing is committed.

## 22. The portrait takes the current role's place · 8 Dec 2026

You asked to remove the current role from the home section and put your profile there.

**What changed**

- The Current role card is gone from the hero, with its "Full experience" link. The role itself is unchanged where it always was: the first entry under Experience, which the nav reaches.
- The portrait is now the right half of the hero on a wide screen (from 58rem): 288px wide, with the printed speed lines the card had behind it, and ゴゴゴ across its lower left corner with a paper edge.
- Below 58rem it sits above the headline with ゴゴゴ beside it: 144px wide on a phone, 192px from 46rem.
- The hero is shorter. At 1280px it went from 657px to 440px, so Projects starts on the first screen. On a 360px phone it went from 1,354px to 622px.
- If `public/profile.jpg` is ever missing, the published hero is the words alone across one column, with no empty half.

**Not changed.** The picture itself (section 21), the headline, the two buttons, the nav. The mockup's Speed lines switch still works; it now switches the lines behind the portrait.

**Left in place, unused.** The card's content: the `short` wording and `featured` order on each entry in `src/content/roles.ts`, and `getCurrentRole` and `getFeaturedEntries` in `src/content/index.ts`. They cost nothing and bring the card back in a few lines.

**Still yours to decide**

1. Whether the hero should say your current title somewhere. It no longer does: the headline says "Full-stack developer", and "Junior Full-Stack Developer at Lifesaver Medicords" first appears under Experience. A recruiter skimming the first screen sees the portrait and no employer. One line under the location would restore it.
2. Whether to delete the unused card content above.

**Where it stands.** In the mockup and the site, with the prompt and the README following. Lint, types and the production build pass. Checked in headless Chrome on the built site at 320px, 360px, 760px, 900px, 960px, 1280px and 1920px: nothing scrolls sideways, the speed lines stay clear of the header and the headline, and Home is still marked at the top. Both themes were checked at 1280px, the dark theme also at 360px, and the mockup at 360px and 1280px. Nothing is committed.

## 23. The portrait redrawn as a rough, chaotic sketch · 8 Dec 2026

You asked for the photo in a "sketchy" and chaotic anime style.

**What it is, plainly.** Still a filter over your photo, not a drawing by hand (section 21). The look is a rough key-animation sketch, which suits a site named for sakuga.

**What the new style does**

- Every edge is drawn three times: a violet under-drawing and two passes of ink, each straying its own way, so no line is clean.
- Nothing is filled flat. Tone is scribbled hatching: one layer for a little shade, up to three crossing layers in the hair. Each stroke has its own weight and stops where it likes.
- The colour misses its outline by a few pixels, and skips in places, like a marker used fast.
- Only the brows, eyes and nostrils stay solid ink, so the face still reads as you.
- Behind you: hand-drawn focus lines, four dry brush strokes, three scribbles and ink spatter, on white paper in place of the sunburst.
- The colours are still the site's own, with no pink.

**The script**

- `pnpm portrait` now draws this style. `pnpm portrait --style=ink` draws the earlier one, unchanged to the byte, so nothing is lost.
- `--out=some/file.jpg` writes somewhere else, to compare two looks before choosing.
- `look.sketch.seed` in `scripts/portrait.mjs` gives a different drawing of the same photo: other wobble, other strokes, other spatter.

**A fault found on the way, and fixed.** After the picture was redrawn the site went on showing the old one. Next.js keeps an optimized copy of an image by its address, and the address had not changed. The page now asks for `/profile.jpg?v=<fingerprint of the file>`, worked out in `next.config.ts`, and only that one fingerprint is accepted. This would have bitten on every future change to the picture, on your computer and possibly on the host.

- Because the config has to know the file by name, the portrait is now always `public/profile.jpg`. The `photo` setting in `src/content/profile.ts`, added in section 20, is gone.

**Not changed.** The panel, the speed lines and ゴゴゴ around the picture. In the dark theme the picture keeps its white paper, as the school seals keep their white tiles.

**Still yours to decide**

1. Which style stays: this one, or `--style=ink`.
2. How chaotic. The spatter count, the focus lines and the wobble are numbers in `look.sketch`; the brush strokes and scribbles are six lines in `paintSketch`.
3. The file is heavier, about 285 KB against 93 KB, because scribble does not compress. Visitors get a resized copy from the site (384px or 640px wide), so only the mockup loads the full file.

**Where it stands.** In the site and the mockup, which read the same file. Lint, types and the production build pass. Checked in headless Chrome on the built site at 360px and 1280px in the light theme and 1280px in the dark theme, and in the mockup at 1280px. The optimizer answers the current fingerprint and refuses a wrong one. Nothing is committed.

## 24. Four portrait styles to choose from in the design reference · 9 Dec 2026

You asked for choices in the design reference: "sketchy" and chaotic, realistic anime, chibi anime, and Araki's style.

**What they are, plainly.** Four filters run over the one photo, not four drawings by hand (section 21). Each keeps the photo's pose and likeness and changes only how it is rendered. Two are the styles you already had: Sketchy is the site's picture (section 23), and Araki is the first style (section 21), called `ink` until now. Realistic and Chibi are new.

**The switch**

- The reference bar has a new group, Portrait, with four buttons: Sketchy, Realistic, Chibi and Araki. Pressing one puts that drawing in the hero's panel. It opens on Sketchy, which is what the site shows.
- The Tokens screen shows the four side by side, each with a line saying what it is.
- `?portrait=sketch`, `anime`, `chibi` or `araki` in the address opens the mockup on that drawing, as the other switches do. Any other value is ignored.
- A drawing whose file is missing shows the dashed "photo" box, as before.

**The two new styles**

- Realistic (`anime`) keeps the photo's own skin colours and smooths them into two soft tones, with thin dark lines, glossy hair, the suit and shirt in the site's violets, and a glowing lavender backdrop with soft discs of light. It stays closest to the photo, and it is the only one of the four that keeps colours from it.
- Chibi enlarges and widens the head, enlarges the eyes, and shrinks the lower face and the body. It is then drawn flat, as a sticker: a thick outline, a white border, a blush on each cheek, sparkles, and a spotted disc behind. The blush is lavender: pink stays the Security colour.

**The script**

- `pnpm portrait --style=anime` (or `chibi`, `araki`, `sketch`) draws `public/profile.jpg` in that style. With no style it draws Sketchy, as before.
- `--style=ink` still works. It is the old name for `araki`.
- `pnpm portrait --all` draws all four into `docs/portrait/`, the files the mockup reads: about 285 KB for Sketchy and 70 to 96 KB for each of the others.
- The Sketchy file it writes is the same, byte for byte, as `public/profile.jpg`. The site's picture has not changed.
- Chibi has to know where the face is. The eyes, nose, mouth, chin and crown are positions in `look.chibi`, measured on this photo. Another photo needs its own.

**One thing I had to settle.** The mockup's hero used to read `public/profile.jpg`, the site's own file. It has to show four now, so it reads `docs/portrait/` instead. The mockup and the site are no longer one file: after changing the photo or the script, run both `pnpm portrait` (the site) and `pnpm portrait --all` (the mockup).

**Not changed.** The site. It shows the sketch, and nothing under `src/` was touched. The résumé PDF, the sharing image and the site icon still have no portrait.

**Still yours to decide**

1. Which style the site uses. It is still Sketchy. `pnpm portrait --style=chibi` (or `anime`, `araki`) and a build change it.
2. Whether Chibi is good enough. It is the weakest of the four. The head works. The body does not read as a small body: it is a narrow dark column with one hand at the bottom edge, because a filter can only shrink the body in the photo, not draw a new one. A hand-drawn or generated chibi saved as `docs/portrait/chibi.jpg` takes its place in the mockup.
3. Whether the four previews belong in the repository. They are committed with this entry, about 540 KB together, so the mockup works for anyone who opens it. They are drawn pictures of you, as `public/profile.jpg` already is, and the unedited photo is still ignored. To keep them out, add `/docs/portrait/` to `.gitignore`; the mockup then shows the dashed box to everyone but you.
4. The two commands above. One command could write both, if you would rather not remember two.

**Where it stands.** In the mockup only. Lint, types and the production build pass, run on 10 Dec. Checked in headless Chrome on 9 Dec at 1280px and 360px in both themes: each button swaps the hero's picture, and the four samples show on the Tokens screen. Checked again on 10 Dec: each address option shows its own picture and presses its own button, a wrong value leaves Sketchy, all four samples load, and with the files taken away every panel shows the dashed box. The hero was also captured at 1280px with Chibi showing. Committed with this entry and not pushed.
