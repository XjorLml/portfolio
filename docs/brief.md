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
Amended 11 Dec 2026: what is lacking is finished before anything new is added. See section 34.
Amended 11 Dec 2026: the five project links are in, and SRRV links to its client's site. See section 35.
Amended 11 Dec 2026: the site can be shared and found, it has its checks, and the README is written. See section 36.
Amended 19 Dec 2026: the site's address is `https://portfolio.xjor.dev`. See the end of section 36.
Amended 19 Dec 2026: the tab icon is one italic "L", and the mockup opens with the photo. See section 37.
Amended 22 Dec 2026: production is deployed by the pipeline, after the checks pass. See section 38.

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
- **Naming:** the employers are named. The SRRV client is not named in words, and since 11 Dec 2026 the project links to the client's own site, with their agreement (was "The SRRV client is not.", see section 35). Third parties are described generically (no PhilHealth or Maya by name). No numbers anywhere.
- **Concept:** a dated timeline with four tags: Added, Changed, Fixed, Security. No version numbers.
- **Look:** anime-inspired, after Sakuga VFX: white paper, indigo ink, hard lavender shadows, one pink accent, and controls that react when you press them. All text passes AA in both themes. Changed on 5 Dec 2026 from "one text column, IBM Plex Sans + Mono, vermilion accent". See section 8.
- **Hosting:** Vercel free tier, public repository, the address `https://portfolio.xjor.dev` (was "no domain yet (`SITE_URL`)" until 19 Dec 2026, see section 36), no analytics.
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

## 25. A professional summary and a motto in the hero · 10 Dec 2026

You asked me to suggest a professional summary for the homepage, and to leave one line there: "A shipped, imperfect thing gets real information. An unshipped, 'perfect' thing gets only your imagination."

**The summary.** It sits under the lede, at body size:

> I'm a Junior Full-Stack Developer at Lifesaver Medicords, a healthcare platform, where I lead my team's technical decisions and own the release process. I co-developed its teleconsultation over WebRTC and secured its subscription billing. I work in TypeScript and Go, with Next.js, MySQL, Redis and AWS.

- It is a suggestion: your voice, my words. Every claim in it comes from the Experience entries in `src/content/roles.ts`, and none is new. Correct anything that isn't literally true.
- It answers the question left open in section 22: the first screen now says your title and your employer.
- It is `summary` in `src/content/profile.ts`. Leave it out and the hero closes up.

**Two other wordings**, if the first is not you:

- Shorter, without the title: "At Lifesaver Medicords, a healthcare platform, I lead my team's technical decisions and own the release process: zero-downtime deploys with one-command rollback. Before that I built ERP modules in .NET. I work in TypeScript, Go and C#."
- Résumé style: "Full-stack developer across healthcare and ERP software. Real-time features over WebRTC and WebSocket, secure subscription billing, and zero-downtime releases on AWS. TypeScript, Go and C#."

**The motto.** Your line, word for word, under the two buttons.

- It is set in the display face, italic, at body size, with a lavender rule down its left. It is printed, not pressable, so it has no shadow.
- Each sentence keeps to its own line where there is room: two lines on a wide screen, four on a phone.
- It is `motto` in `src/content/profile.ts`. Leave it out and nothing shows.

**What it costs.** The hero is taller. At 1280px it went from 440px to 650px, and Projects still starts on the first screen. On a 360px phone it went from 622px to about 965px, and the two buttons moved from about 660px down the page to about 880px, which is below the first screen on most phones.

**Not changed.** The headline and the lede. The résumé PDF, `/resume.json` and the page's description still use the headline and the lede, not the summary.

**Still yours to decide**

1. The wording. It is your summary, and the three above are starting points.
2. "Junior". It is your title, so the summary says it. The second wording leaves it out.
3. Whose line the motto is. It shows without a name, as yours. If you are quoting someone, tell me who and I will credit them under it.
4. The phone. A shorter summary, or the summary placed after the buttons, would bring the buttons back onto the first screen.
5. Whether the résumé should carry the summary too. It still opens with the lede, and it has to fit one page.

**Where it stands.** In the mockup and the site, with the prompt following. Lint, types and the production build pass. Checked in headless Chrome on the built site at 320px, 360px, 760px, 960px and 1280px in the light theme and at 360px and 1280px in the dark theme, and in the mockup at 1280px in light and 360px in dark: nothing scrolls sideways, the mockup and the site measure the same, and the summary and the motto take their colours from the theme. Nothing is committed.

## 26. The summary comes out · 10 Dec 2026

You asked me to remove the professional summary, to suggest other headlines, and whether I would use the unedited photo in place of the edited ones.

**The summary**

- It is gone from the mockup and the site, with its `summary` setting in `src/content/profile.ts` and its style. The motto stays under the buttons.
- The hero is 514px tall at 1280px. It was 650px with the summary and 440px before the motto. On a 360px phone it is 743px: it was about 965px with the summary and 622px before the motto. The two buttons are back at about 660px down the page on a phone.
- The question from section 22 is open again: the first screen does not say your title or your employer.

**Headlines.** The headline is unchanged: "Full-stack developer who owns the parts that have to work." These five are suggestions, and none is in the site. The words in brackets are the ones the highlight band would sit behind.

1. "Full-stack developer who ships it, then keeps it running." (keeps it running.) My pick. It pairs with the motto under it, and it is what you do: you build the features and you own the release, the rollback and the production fixes.
2. "Full-stack developer who leads technical decisions and owns the release." (owns the release.) It carries what the summary said, in one line.
3. "Full-stack developer, from the first commit to the rollback plan." (the rollback plan.) It says the range of the work.
4. "I build software for the day things go wrong." (things go wrong.) The closest to the lede, so the lede would shorten to "The dropped call, the retried payment, the bad deploy."
5. "Full-stack developer building healthcare software that has to stay up." (has to stay up.) It names your field. It also narrows you to it, and your own projects are not healthcare.

A headline is `headline` and `headlineMark` in `src/content/profile.ts`, and one line in the mockup. The page's description and `/resume.json` are built from the headline, so they change with it.

**The photo.** I would keep a drawn one.

- The page is ink, lavender and white. The photo is a studio portrait on a blue backdrop, and it would sit in a manga panel with ゴゴゴ and speed lines that were made for a drawing.
- The unedited photo has been kept out of the public repository on purpose. Using it on the site publishes it, on the site and on GitHub.
- If being recognised matters more than the style, the Realistic drawing is the middle way: it keeps your own colours and your likeness. A lightly edited photo is another: the real photo cropped to the panel with only the backdrop changed to lavender. I can add that to the Portrait switch in the mockup so you can compare the five side by side.

**Still yours to decide**

1. The headline: keep it, or one of the five.
2. The picture: Sketchy as now, another drawing, or the photo.
3. Whether the first screen should say your title, now that the summary is gone.

**Where it stands.** In the mockup and the site, with the prompt following. Lint, types and the production build pass. Checked in headless Chrome on the built site at 320px, 360px, 760px and 1280px, with both themes at 360px and 1280px, and in the mockup at 1280px in light and 360px in dark: the summary is gone, the motto is in place, nothing scrolls sideways, and the mockup and the site measure the same. Nothing is committed.

## 27. The motto takes the lede's place · 10 Dec 2026

You asked to change the line under the headline from "I build for the moment things go wrong: the dropped call, the retried payment, the bad deploy." to "A shipped, imperfect thing gets real information. An unshipped, 'perfect' thing gets only your imagination."

**What changed**

- The motto is now the line under the headline, in the lede's own style. It no longer sits under the buttons: the same line twice would say nothing new.
- Each sentence keeps to its own line where there is room: two lines on a wide screen, four on a phone.
- The hero is 440px tall at 1280px again, as it was before today. On a 360px phone it is 649px, 27px more than before today, because the new line runs to four lines there and the old one to three.

**One thing I had to settle.** The old line was also the summary on the résumé and half of the page's description, the text a search result or a shared link shows. I left both as they are: you asked about the line on the page, and the old line still says what you do. So it stays in `src/content/profile.ts` as `subline`, and the new one is `motto`. The hero shows the motto, and falls back to the subline if the motto is ever removed.

**Not changed.** The headline, the résumé PDF, `/resume.json` and the page's description.

**Still yours to decide**

1. Whether the résumé and the description should take the new line too. Put the new line in `subline` and run `pnpm resume:pdf` to print the résumé again.
2. The old line. It said the site's thread, things going wrong and what happens instead, which the path lines on the project cards play out. It is no longer on the first screen. Headline 4 in section 26 would say it again.
3. Whose line the motto is (section 25).
4. The headline and the picture (section 26) are still open.

**Where it stands.** In the mockup and the site, with the prompt following. Lint, types and the production build pass. Checked in headless Chrome on the built site at 320px, 360px, 760px and 1280px, with both themes at 360px and 1280px, and in the mockup at 1280px in light and 360px in dark: the new line is under the headline, nothing is under the buttons, nothing scrolls sideways, and the mockup and the site measure the same. Nothing is committed.

## 28. Projects become a deck · 10 Dec 2026

You asked to convert the projects into stacks. I asked which of four things that meant, and you chose stacked cards: a deck.

**What changed**

- One preview is on top. The other two are tucked behind it, drawn as two card edges, each 7px across and 8px down from the one above, with the screentone under the last.
- Prev and Next sit under the deck. They deal through the previews and wrap around: Next from the third comes back to the first.
- From 46rem each button says which project it brings up, for example "Next: SRRV visa platform". On a phone they say Prev and Next. The label a screen reader hears always has the name, and after a press it is told which project is showing: "Project 2 of 3: SRRV visa platform".
- Each card says where it is in the deck: 1 / 3.
- Nothing slides. The top card changes at once, so there is nothing to switch off under reduced motion.
- The previews differ in length. A press at the foot of a long one, which is where the buttons are on a phone, brings the next card's top back under the header.
- The buttons are quiet pills with the drawn arrow, turned left and right. The deck is the thing to look at, so they do not get the solid shadow of the two hero buttons.

**With scripting off.** All three previews are listed one under another, each with its number, and there are no controls. This is what the site did before today. Every preview is always in the page: which one is on top is one attribute, and CSS hides the others only where scripting is on.

**What it costs**

- One project shows at a time, and Projects are the focus of the site. A visitor who never presses Next sees Duewise only. The two edges, the 1 / 3 and the names on the buttons say the others are there, and each is one press away.
- A browser's find-in-page does not look inside the two tucked previews.
- The page is two cards shorter, and what is under the deck moves a little on a press, because the previews are not the same height.
- A browser from before late 2023 does not know the scripting test the deck is hidden with. It lists all three previews, as with scripting off, and shows two buttons that change nothing it can see.

**Not changed.** The previews themselves, their order (newest first), and every other section.

**Still yours to decide**

1. Whether the trade is right for you: a tidier page against two projects behind a press. The list comes back by rendering the cards without the deck, one change in `src/components/home/projects.tsx`.
2. Which project is on top. It is the newest. The order is the order in `src/content/projects.ts`.
3. A swipe on a phone. Today it is the two buttons only.

**Where it stands.** In the mockup and the site, with the prompt following. Lint, types and the production build pass. Checked in headless Chrome on the built site at 320px, 360px, 760px and 1280px, with both themes at 360px and 1280px, and in the mockup at 1280px in light and 360px in dark, and once with Screentone switched off: one preview shows, Next three times comes back to the first, Prev from the first goes to the last, the buttons name the right projects, a press at the foot of a long card on a phone lands the next one under the header, nothing scrolls sideways, and no script error is reported. With scripting off, read from a capture at 1280px: three previews listed, no buttons. Nothing is committed.

## 29. Experience becomes a timeline, in the mockup only · 10 Dec 2026

You sent a picture of a timeline: a line down the middle, a dot for each entry, and the entries taking turns on its left and right. You asked for Experience to become one, in the mockup only.

**What changed** (in `docs/design-reference.html`)

- One ink line, 3px thick, carries a dot for each of the four entries: the two roles and the two schools. A dot sits beside its entry's dates. The current role's dot is filled with the button colour (`--pri`). The others are paper with an ink outline. No pink.
- From 58rem the line runs down the middle and the entries take turns, left then right. A right-hand entry starts 6rem lower than the one on its left, and a new pair starts under the longer of the two before it. Each entry's dates hug the line, with the Now stamp next to its dot.
- Below 58rem the line runs down the left and every entry sits to its right. A card gives up 25px of width to it.
- "Education" sits on the line and breaks it: in the middle when wide, at the left when narrow. It had a thin rule under it, which is gone.
- The column of dates on the left of each role (46rem and up) is gone. The dates are a row above the card at every width.
- A card is half as wide from 58rem, 31rem at most, so there a tag sits above its entries, as it does on a phone, and not in a column beside them.
- The two role titles now wrap there. The "·" stays at the end of the first line.
- The Tokens screen has a sample of the line and its two dots. The notes at the top of the mockup say the timeline is in the mockup only.
- Nothing moves and nothing new can be pressed. The filter works as before: a role with no matching entry leaves, and its side of the line stays empty.

**What it costs**

- From 58rem the two roles sit side by side, the older one 6rem down, and not one under the other. "Newest first" is read from the dots and the dates.
- The right-hand side is empty under the shorter role: about 320px at 1280px.
- A line of a role's entries is about 55 characters long, down from about 80, so the cards are taller. The current role's card is 1,192px tall at 1280px. At 760px, where a card is close to its old width, it is 927px.

**Not changed.** The site (`src/`), `docs/portfolio-prompt.md` and `README.md`. The site still shows each role with its dates in a column on its left, so the mockup and the site differ here on purpose. The words of every entry, their order, the tags and the filter are as they were.

**Still yours to decide**

1. Whether the site follows. It uses the same class names, so it is the Experience rules in `src/app/globals.css` and one no-break space in the title in `src/components/home/experience.tsx`. The prompt and the README would follow it.
2. The step. A right-hand entry starts 6rem lower. The other way is for each entry to start halfway down the one before it. That is closer to your picture when entries are short, but beside these two roles it would leave the top right empty for about 600px.
3. Whether Education belongs on the same line as the roles. It is on it now, under them, as a label.

**Where it stands.** In the mockup only. Lint, types and the build were not run, because nothing they read has changed. Checked in headless Chrome in the mockup at 320px, 360px, 760px, 960px and 1280px, in both themes at 360px, 760px and 1280px: the line is in the middle at 960px and 1280px and on the left below, the four dots sit on it in date order, the entries go left, right, left, right when wide, "Education" covers the line, no text spills out of a card, nothing scrolls sideways, the filter still hides and shows entries (Fixed, Security and Changed were pressed), and no script error is reported. With scripting off, read from a capture at 1280px: the same timeline, without the filter. The Tokens sample was read at 1280px in light and 360px in dark. Nothing is committed.

## 30. The schools share the line with the roles · 10 Dec 2026

You said the education should also share the line with the roles. In section 29 the "Education" heading sat on the line and cut it in two, so the schools had a length of line to themselves. I read your note as: one line, with the schools on it like the roles.

**What changed** (in `docs/design-reference.html`)

- The line runs unbroken from the current role to the older school: one line, four dots.
- The two schools are the next two entries after the roles. When wide they go left, then right and 6rem lower, as the roles do. When narrow they come under the roles. The space between the last role and the first school is the space between any two entries, 2rem.
- The "Education" heading is no longer shown. It is still in the page for screen readers and still names the schools' group.
- Each school says "education" beside its dates, in the small chip that says "personal" or "freelance" on a project. With the dashed card and the seal, that is what tells a school from a role.
- The section is about 70px shorter at 1280px.

**Not changed.** The site, the prompt and the README, as in section 29. The roles, the dots, the step and the filter.

**For the site, if it follows.** The schools count left and right from their own first entry. With two roles that continues the roles' turns. With an odd number of roles the first school would start on the same side as the last role, so the site should count across both lists.

**Still yours to decide**

1. The label. It is the word "education" in a chip, lower case like the chips on the projects. A shown "Education" heading can come back beside the line, without breaking it, if you want one.
2. From section 29, still open: whether the site follows, and the size of the step.

**Where it stands.** In the mockup only. Lint, types and the build were not run, because nothing they read has changed. Checked in headless Chrome in the mockup at 320px, 360px, 760px, 960px and 1280px, in both themes at 360px and 1280px: the line runs from above the first dot to the foot of the last card with nothing drawn across it, the four dots sit on it in date order, the schools go left then right when wide, the heading is hidden and still names its group, no text spills out of a card, nothing scrolls sideways, and no script error is reported. With the filter pressed (Fixed at 1280px and 360px, Security at 760px) the schools follow the one role that stays. With scripting off, read from a capture at 1280px: the same timeline, without the filter. Nothing is committed.

## 31. A goal and a contribution for each role and project, in the mockup only · 10 Dec 2026

You sent a picture of work entries with one short paragraph each. You asked for the work and the projects to be summarised as a goal and a contribution, in the first person, and said the wording of the work experience looks boastful.

**What changed** (in `docs/design-reference.html`)

- Each role and each project has two short parts, Goal and Contribution, a sentence or two each, written as "I" or "we".
- On a role they take the place of the line about leading decisions and of the list of tagged entries. The stack chips moved under them. At 1280px the current role's card is 385px tall, where it was 1,192px, and the whole of Experience fits one screen.
- On a project they take the place of the description and of "How it's built". The goal is on the left, under the path line. The contribution, the stack and the links are on the right. On a phone the order is goal, contribution, stack, links.
- The tagged entries and the tag filter are not deleted. They are behind a switch in the mockup's reference bar, Changelog (it was Filter), which is off to start with. Switched on, each role shows its entries under the goal and contribution, and the filter comes back.
- Experience now opens with "Newest first. For each job: what we were building, and my part in it."

**The words**

- Lifesaver Medicords. Goal: "We are building a platform where patients can see a doctor online, get a digital prescription and pay for their subscription." Contribution: "With my team I built the online consultations over WebRTC, including recovery when a call drops. I also work on prescriptions, sign-in, billing, tests and deploys, and I help plan our sprints."
- Sunshine Multi Plus Corporation. Goal: "The team was building a desktop ERP system that handles inventory, sales, purchasing and dispatch in one place." Contribution: "I worked on the Inventory, Sales, Purchasing and Dispatching modules, and built the Item Entry and Canvass Sheet modules. I also reworked database views and stored procedures, added Redis caching, and helped new interns get started."
- Duewise. Goal: "I wanted an app that keeps my bills, subscriptions and recurring payments in one place, and still reminds me when the phone has no connection." Contribution: "I planned and built it on my own, with AI assistance: the acceptance criteria and the tests came before the code. I kept the business logic apart from the screens and the data, and set up automated tests and a signed Android release."
- SRRV visa platform. Goal: "The client needed one place to handle applications for the Special Resident Retiree's Visa (SRRV), a Philippine visa for retirees: reviewing applications and documents, and keeping track of payments." Contribution: "I built the access rules for applicants, admins and super admins, and the admin side: dashboards, application and document review, and payment reports with CSV export. A change shows at once and undoes itself if the save fails."
- Inventory Management PWA. Goal: "I wanted an app that tracks what we have at home, warns me when something runs low and writes the shopping list." Contribution: "I built it on my own: the inventory, the shopping list, and an assistant that answers questions such as "what can I cook?" from the live inventory data. I also added sign-in with protected routes, and tests with Jest and React Testing Library."

**How the wording was toned down.** I only weakened a claim or left it out. Nothing says more than the old entries did.

- "I lead technical decisions on my team, define feature requirements and plan our Scrum sprints" became "I help plan our sprints". Leading decisions and defining requirements are left out.
- "Co-developed" became "With my team I built".
- "I own the release process" became "I also work on … deploys".
- "The Dispatching module, which I led" became "I worked on the … Dispatching modules".
- "Mentored and onboarded new interns" became "helped new interns get started".
- "The central admin dashboard cut processing time" is left out.
- The claims that read like a specification (HIPAA-aligned, zero-downtime, idempotent) are left out of the summary. They are in the changelog and the résumé.

**What is my guess, and yours to correct**

- Every goal. I wrote each from what the old entries say the product does. Only you know what the work was for.
- "On my own" for the two personal projects, and "I built" for the client's platform. Say if anyone else worked on them.
- "My bills" and "what we have at home": that the two apps were made for your own use.

**Not changed.** The site (`src/`), `src/content/roles.ts` and `projects.ts`, `docs/portfolio-prompt.md`, `README.md`, and the résumé, both the PDF and its sheet in the mockup. The résumé still says "Lead technical decisions", "Own the release process" and "led the Dispatching module".

**Still yours to decide**

1. The words. Each is a draft in your voice.
2. What happens to the changelog on the site: gone from the page and kept in the résumé, which is what the mockup shows; or behind a press under each role; or as it is. The Changelog switch in the mockup shows the second next to the first.
3. Whether the site follows, and whether the résumé is toned down too. A résumé usually speaks more firmly than a page, so I left it.
4. The two labels. "Goal" and "Contribution" are your words. "What it was for" and "My part" would say the same less formally.

**Where it stands.** In the mockup only. Lint, types and the build were not run, because nothing they read has changed. Checked in headless Chrome in the mockup at 320px, 360px, 760px, 960px and 1280px, in both themes at 360px and 1280px: each role and each project shows Goal, then Contribution; the old description, list and scope line are nowhere in the page; the tagged lists are hidden and the Changelog switch is unpressed; all three projects were dealt through the deck and nothing spills out of a card; a project is two columns at 960px and 1280px and one column below; nothing scrolls sideways; no script error is reported. With Changelog switched on, at 1280px and 360px: the lists and the filter show, and pressing Fixed and Security hides and shows entries as before. With scripting off, read from two captures at 1280px: three projects listed and the timeline, each with its goal and contribution, and no lists. Nothing is committed.

## 32. The goal and contribution become one paragraph · 10 Dec 2026

You asked for a full paragraph in place of the two parts, with the words Goal and Contribution removed.

**What changed** (in `docs/design-reference.html`)

- Each role and each project has one summary paragraph and no labels. It still says what the work was for and then my part in it, in the first person.
- On a role the paragraph is under the line that says what the company makes, and the stack chips are under it.
- On a project the paragraph is at the top of the right-hand side, over the stack and the links. The left-hand side keeps the name, the one-line description and the path line.
- At 1280px the current role's card is 314px tall, where the two parts made it 385px.

**The words**

- Lifesaver Medicords: "I'm part of the team building a platform where patients can see a doctor online, get a digital prescription and pay for their subscription. With my teammates I built the online consultations over WebRTC, including recovery when a call drops. I also work on prescriptions, sign-in, billing, tests and deploys, and I help plan our sprints."
- Sunshine Multi Plus Corporation: "I was part of the team building a desktop ERP system that handles inventory, sales, purchasing and dispatch in one place. I worked on the Inventory, Sales, Purchasing and Dispatching modules, and built the Item Entry and Canvass Sheet modules. I also reworked database views and stored procedures, added Redis caching, and helped new interns get started."
- Duewise: "I wanted an app that keeps my bills, subscriptions and recurring payments in one place, and still reminds me when the phone has no connection. I planned and built it on my own, with AI assistance: the acceptance criteria and the tests came before the code. I kept the business logic apart from the screens and the data, and set up automated tests and a signed Android release."
- SRRV visa platform: "A client needed one place to handle applications for the Special Resident Retiree's Visa (SRRV), a Philippine visa for retirees. I built the access rules for applicants, admins and super admins, and the admin side: dashboards, application and document review, and payment reports with CSV export. A change shows at once and undoes itself if the save fails."
- Inventory Management PWA: "I wanted an app that tracks what we have at home, warns me when something runs low and writes the shopping list. I built it on my own: the inventory, the shopping list, and an assistant that answers questions such as "what can I cook?" from the live inventory data. I also added sign-in with protected routes, and tests with Jest and React Testing Library."

The claims are the ones in section 31, joined up. The first sentence of each role is new wording ("I'm part of the team building", "I was part of the team building") so that the paragraph starts with you. What section 31 lists as my guesses still are.

**Not changed.** The site, the content files, the prompt, the README and the résumé, as in section 31. The Changelog switch still shows the tagged entries under the paragraph.

**Still yours to decide.** Items 1 to 3 of section 31. Item 4, the two labels, no longer applies.

**Where it stands.** In the mockup only. Lint, types and the build were not run, because nothing they read has changed. Checked in headless Chrome in the mockup at 320px, 360px, 760px, 960px and 1280px, in both themes at 360px and 1280px: each role and each project has one paragraph and no Goal or Contribution label; a project's only labels are Stack and Links; all three projects were dealt through the deck and nothing spills out of a card; nothing scrolls sideways; no script error is reported. Also read at 1280px with the path lines switched off, and with Changelog switched on and Fixed pressed. With scripting off, read from a capture at 1280px: three projects listed, each with its paragraph, and the timeline under them. Nothing is committed.

## 33. The site waits, and the photo itself joins the portraits · 10 Dec 2026

You said the site stays behind and the prototype comes first. You also asked to try the photo that has not been edited, in the prototype.

**Decided.** Design and wording go into the mockup only, until you say to carry them over. This answers "whether the site follows" in sections 29 to 32: not yet. Those sections list what the site will be missing.

**What changed** (in `docs/design-reference.html`)

- Portrait in the reference bar has a fifth choice, Photo. It puts the photo itself in the hero's panel, with nothing done to it. `?portrait=photo` does the same.
- It is the file the drawings are made from, `docs/portrait/source.jpg`. No copy was made. Git ignores that file, so the photo is still not in the repository, and a copy of this folder without it shows the dashed box.
- The panel shows the same head and shoulders as the drawings. The mockup tells the browser which part of the photo to show: the crop that `pnpm portrait` uses. Chrome and Edge do this. Firefox and Safari did not have the property when this was written, and show the whole width of the photo from its top edge.
- The Tokens screen shows the photo as a fifth sample beside the four drawings.
- The mockup still opens with Sketchy.

**What it costs**

- The file is 2.8 MB, 2925 by 4095. That is fine for a file opened from disk. A site would need a cropped, smaller copy.
- The panel's dressing (the slanted frame, the speed lines, the ゴゴゴ) was drawn to go round a drawing. Round a studio photo it reads as stickers on a photograph. That is the thing to judge when you compare.

**Not changed.** The site, which shows the sketch (`public/profile.jpg`). The script, the four drawings and `.gitignore`.

**Still yours to decide**

1. Which picture: one of the four drawings, or the photo. *Settled 19 Dec 2026: the photo, in the mockup and on the site. See section 37.* What I said in section 26 stands: a drawing fits the theme, and the photo is the one a recruiter will know you by. If it is the photo, I would take the lettering and the speed lines off it. Speed lines under Additions shows it without the lines.
2. If it is the photo: *you said yes on 19 Dec 2026, see section 37.* a cropped copy would have to go into git and onto the public site. That makes the photo public, which the original has not been.

**Where it stands.** In the mockup only. Lint, types and the build were not run, because nothing they read has changed. Checked in headless Chrome in the mockup: it opens with Sketchy; pressing Photo at 1280px loads the photo into the panel with the drawings' crop, and pressing Sketchy brings the sketch back; `?portrait=photo` was read at 360px and 760px in light and at 1280px in dark; the Tokens screen shows five samples; nothing scrolls sideways; no script error is reported. Firefox and Safari were not run: what they show is read from the CSS, not from a capture. `git status` does not list the photo. Nothing is committed.

## 34. Gaps before features · 11 Dec 2026

You asked what a recruiter and a senior full-stack developer would say about the prototype. Then you sent six ideas taken from a reference portfolio, asked for them to go into the plan, and set a rule: what is lacking here gets finished before any new feature is added.

**The rule**

- Nothing new is built while an item under "Lacking" below is open. That holds for the mockup and for the site.
- Lacking means one of three things: a part of the page promises something it does not have, this brief lists it as baseline and it is not built, or a reader would find it wrong. A feature is a new part, control, interaction or page.
- An item that waits on you is still open. I ask for it. I do not build something new to stand in for it.
- Closing an item, and fixing what is already there, is always allowed.
- A new idea goes under "Parked" with a line on what it is for. It does not start.
- An item leaves the list when it is done and checked, or when you strike it off. Only you lift the rule, for one feature or for good.
- The rule is also in `AGENTS.md`, which every session reads first, and in section 8 of `docs/portfolio-prompt.md`.

**Where the six ideas went**

| Idea from the reference | Where it is now |
|---|---|
| Social image, sitemap, robots and structured data | Lacking, item 9 |
| All three projects seen without a press | Lacking, item 6. The index above the deck is parked |
| A picture per project | Lacking, item 2. The drawn title cards are parked |
| The portrait as a pile | Parked |
| The About formula | Lacking, item 3 |
| One line per role | Lacking, item 8 |

**Lacking: finish these first**

Waiting on you:

1. **Project links.** *Done · 11 Dec 2026: all five links are in, see section 35.* Duewise and the Inventory PWA each show two "link needed" pills. Send the addresses (repository, download, live demo), or say which do not exist. Open since section 6. The published site leaves the pills out, so today it would show three projects and not one link.
2. **A picture for each project.** The cards are words only. In the reference every project row has a picture. Send one screenshot of each. Open since section 2.
3. **The About text.** The section is empty, so it and its nav link are left out when published. The reference's formula is about 80 words: how I got into this, what I still like most, one line of stack. The story has to come from you. I shape it.
4. **What the first screen says about you.** It gives your name, "Full-stack developer", the motto and Manila. It does not give your title, your employer or your stack. Open since section 22. With it, the line under the headline: the headline promises "the parts that have to work" and the motto praises a shipped, imperfect thing. A reader can turn one against the other.
5. **One voice for the page and the résumé.** There are three titles: "Full-stack developer" in the headline, "Junior Full-Stack Developer" under Experience, and "Full-Stack Software Developer" on the résumé. The résumé says "Lead technical decisions" and "Own the release process". The mockup says "I'm part of the team" and "I help plan our sprints". Section 31, item 3.
6. **All three projects without a press.** The deck shows Duewise, and a visitor who never presses Next sees nothing else. Section 28, item 1. Listing the three is one change and adds nothing new. An index above the deck is new, and is parked below.
7. **Facts to confirm or correct.** ".NET Framework" is under Frontend. The .NET role's stack is WinForms, Go, SQL Server and Redis: no C#, and Go is not explained. "HIPAA-aligned" describes a Philippine platform, where a reader may expect the Data Privacy Act. Express.js, Material UI and React Query are in the Stack and in no role or project. SQLite, xUnit and Jest are in a project and not in the Stack.
8. **The site follows the mockup.** The site still has the dates column and the tagged changelog. The mockup has the timeline and one paragraph for each role and project. The reference agrees with the mockup: each role is a company, its years, a title and one sentence. Held by section 33 until you say.

Mine to build. None needs a decision from you:

9. **Sharing and search.** *Done · 11 Dec 2026, see section 36. You gave the site's address on 19 Dec 2026 and it is in.* A 1200×630 share image, a sitemap, robots, a theme colour, and Person and ProfilePage structured data. `src/app/layout.tsx` has a title and a description and nothing else, so a link pasted into an application shows no card. Section 1 lists the image, the sitemap and robots as baseline. The theme colour and the structured data are page metadata in the same files.
10. **Checks.** *Done · 19 Dec 2026. Built on 11 Dec 2026, see section 36. You had the branch pushed on 19 Dec 2026, and the CI workflow ran on GitHub for the first time and passed: the check script and all 58 smoke tests.* The `check` script, a Playwright smoke test with an accessibility scan, and GitHub Actions CI, all from section 1. Playwright is installed and there is no test.
11. **The README.** *Done · 11 Dec 2026, see section 36.* It still opens with the scaffolder's text. It should say what the site is, how to run it and that it was built with an AI coding agent from a written brief (section 3), and point to the decision records.
12. **Stale lines in the mockup.** *Done · 11 Dec 2026, see section 36.* The Tools row of its résumé sheet has fallen behind the real PDF, and the comment at the top of the file still calls the résumé the last section of the page.

**Parked: new, and not started**

- **An index above the project deck.** Three rows: name, kind and one-line summary. Pressing a row deals that card to the top, so the deck stays. From the reference, which shows every project at once as a row. It is one way to close item 6.
- **A drawn title card for each project.** In ink and screentone, with the path line as its caption. A stand-in for item 2. It moves up only if you say no screenshots are coming.
- **The portrait as a pile.** The reference stacks five prints at slight angles and captions them. Here, pressing the panel would deal the next of the four drawn styles in `docs/portrait/`, with a caption naming it. It keeps to the rule that nothing moves until it is pressed.
- **From section 2,** chosen earlier and not started: the command palette, `/llms.txt`, Notes and the scroll fade-in.
- **From section 28:** a swipe on the deck.
- **A `CHANGELOG.md` for the site itself.** The prompt asks for one (section 5 there). Section 1 here does not list it, and it is not under Lacking, so it was not written with the README. It would list what changed in each version of the site, from the commit history.

**From the review: for you to weigh, no work attached**

- The Stack cannot be scanned. It has 34 items. About ten show at 1280px and three on a phone, and they drift. A plain grouped list would take a part away, not add one.
- From 58rem the timeline takes turns left and right. It reads slower than a list, and the two roles sit side by side.
- The sketched portrait and its ゴゴゴ will divide readers.
- The résumé has no phone number, and nothing anywhere has a number. Both are decisions in section 3. A recruiter may still ask.
- On a phone 360px wide and 740px tall the hero's two buttons end at 738px, so the browser's own bars cover them.
- A senior developer will ask which parts you wrote. Duewise says "with AI assistance", and this repository shows that an agent built the site. Be ready to explain any part of it.

**Not changed.** The mockup, the site and the résumé. Nothing was built.

**Still yours to decide**

1. Items 1 to 8.
2. Whether two things are sorted right. The theme colour and the structured data count as lacking, because they are page metadata and sit in the same files as the share image. The drawn title cards count as new.
3. Whether items 9 to 12 start now. *Settled later the same day: you said to start them. See section 36.* They need nothing from you. Section 33 keeps design and wording in the mockup, and items 9 to 11 are neither.

**Where it stands.** In `docs/brief.md`, `AGENTS.md` and `docs/portfolio-prompt.md` only. Lint, types and the build were not run, because nothing they read has changed. The review behind this list was read from the mockup in headless Chrome at 1280px and 360px in both themes, from the résumé PDF and from the files in `src/`. Your GitHub and LinkedIn pages were not opened, the reactions were not watched in motion, and Firefox and Safari were not run. Nothing is committed.

## 35. The project links · 11 Dec 2026

You asked me to ask for what the project links need: item 1 of section 34. I asked for each address, and you sent them.

**What you sent**

| Project | Link | Address |
|---|---|---|
| Duewise | Repository | `https://github.com/XjorLml/Duewise` |
| Duewise | Download | The repository's Releases: `https://github.com/XjorLml/Duewise/releases/latest` |
| SRRV visa platform | Live site | `https://retirewellsrrv.com/` |
| Inventory Management PWA | Repository | `https://github.com/XjorLml/Inventory` |
| Inventory Management PWA | Live demo | `https://inventory.xjor.dev/` |

- The demo needs an account, so its link says so.
- SRRV is linked, and you said the client agrees. Section 3 said the client is not named, and this address names them, so I asked before using it.
- The links go into the mockup and the site. They are addresses, not design or wording, so section 33 does not hold them back.

**What I checked first.** Each address was opened in a browser that was signed in to nothing.

- Both repositories are public.
- The SRRV site loads.
- The demo loads, and its first screen is "Sign in with Google".
- Duewise has no published release. The Releases address lands on a page that says "There aren't any releases here", so there is nothing to download.

**What changed**

- Four links are in: Duewise's Repository, SRRV's Live site, and the Inventory PWA's Repository and "Live demo (sign-in needed)". Each is the pill the site already had, with the drawn arrow.
- Duewise's Download is not in. I do not publish a link that leads to an empty page. It stays a reminder: a dashed "link needed" pill in the mockup and in development, and left out of the published site.
- SRRV's line "Client work, so there is no public link." is gone, in the mockup and the site.
- `src/content/projects.ts` holds the addresses. No component and no style changed.
- `/resume.json` now gives each project an address: its first link.
- The Naming line in section 3 says what is now true.
- Section 2 of `docs/portfolio-prompt.md` lists the links with each project's facts.

**What it costs**

- The address names the SRRV client. The words on the card still do not.
- The SRRV link opens the client's public pages. The admin side, which is most of what the card describes, is not something a visitor can open.
- The demo stops a visitor at a sign-in. A reviewer who has to sign in with their own Google account may leave.
- Published, Duewise shows one link, its repository.

**Not changed.** The components, `globals.css` and the résumé PDF, which shows no project links. No other item in section 34.

**Still yours to decide**

1. Duewise's Download. *Settled later the same day: you published the release and the link is in. See the end of this section.* (Was: publish a release on the repository with the signed APK attached, then tell me, and the link goes in. Or say there will be none, and I take the reminder out.)
2. A way into the demo without an account: a guest login, or a mode that shows sample data. That is a change to the Inventory app, not to this site.
3. Whether the SRRV card should name the client in words, now that its link does.
4. The domain. *Settled 19 Dec 2026: `https://portfolio.xjor.dev`, see the end of section 36.* The demo is on `xjor.dev`, and section 3 says there is no domain yet. If this site is to live on that domain, tell me the address: the sitemap and the share image in item 9 of section 34 need it.

**Where it stands.** In the mockup and the site, with the prompt following. Lint, types and the production build pass. Checked in headless Chrome on the built site and in the mockup, at 360px and 1280px in both themes, with all three projects dealt through the deck each time: every pill has the address in the table, fits inside its card and takes its colours from the theme, the site shows no "link needed" pill and the mockup shows one (Download), nothing scrolls sideways, and no script error is reported. `/resume.json` was read from the built site: three projects, three addresses. The links were read, not pressed, and their reactions were not played. Nothing is committed.

**Later the same day: the Download is in.** The release existed as a draft, which only you could see. You published it and asked me to check.

- Signed in to nothing, `https://github.com/XjorLml/Duewise/releases/latest` now opens "Duewise 1.0.1", tag `v1.0.1`, marked Latest, with `Duewise-v1.0.1.apk` attached.
- Duewise's Download pill is a real link to that address, in the mockup and the site. The address always opens the newest release, so it does not change when you publish 1.0.2.
- No project has a "link needed" pill now. The Tokens screen keeps its sample of one.
- Item 1 of section 34 is done.
- One thing on the release page is yours to change, because it is public now: its notes still end "Draft for review. Automated checks do not establish phone, accessibility or notification-delivery acceptance."
- Lint, types and the production build pass. Checked again in headless Chrome on the built site and in the mockup, at 360px and 1280px in both themes, all three projects each time: Duewise shows Repository and Download with the right addresses, every pill fits its card, nothing scrolls sideways, and no script error is reported. The APK was not downloaded or installed. Nothing is committed.

## 36. Sharing, checks and the README · 11 Dec 2026

You said to start items 9 to 12 of section 34. They were mine to build and needed no decision from you.

**Item 9: sharing and search**

- **A share picture.** A link to the site, pasted into a chat, a post or a job application, now shows a card. The picture is 1200 by 630 and is drawn when the site is built, from the same profile as the page: your name, the headline with its lavender band, "Full-Stack Software Developer · Manila, PH", and the portrait as a tilted panel with a hard shadow. It is `src/app/opengraph-image.tsx`.
- **Tags.** Every page carries the Open Graph and Twitter tags, with its own title and description. The home page also names its one canonical address. The résumé sheet and the 404 page do not, and the sheet is still marked `noindex`.
- **A sitemap and robots.** `/sitemap.xml` lists the one page. `/robots.txt` opens the site to crawlers and names the sitemap. A Vercel preview is closed to crawlers, so a draft of the site is not indexed.
- **A theme colour.** The browser's own bars, such as the address bar on a phone, take the page's background. The theme button changes them with the page.
- **Structured data.** The home page describes itself to search engines as a profile page about one person: your name, a job title, the headline and subline, the portrait, your email, Manila and the Philippines, your GitHub and LinkedIn addresses, your employer and both schools. It is built from the content files, so it says nothing the page does not.

**Item 10: checks**

- **`pnpm check`** runs the linter, the type-checker, 32 unit tests and a production build, and stops at the first failure.
- **The unit tests** validate the content beyond what its schema can say, and prove the rule for what is public. One test swaps in made-up roles, projects and case studies, some of them drafts and some private, and checks that none reaches the lists the pages draw, `/resume.json` or the structured data. Another fails if any file outside `src/content/` reads the raw lists. I broke the rule on purpose to see the tests fail. Five did. Then I put it back.
- **`pnpm test:e2e`** is the smoke test. It starts the built site and opens every page at a desktop and a phone size, 58 tests in all. A page fails if the browser reports an error, if it scrolls sideways, or if the axe scan finds a WCAG 2.2 A or AA problem, in the light theme or the dark. It also asks for every file the site serves, follows the old addresses, reads the share tags and the structured data, and presses the theme button.
- **CI.** `.github/workflows/ci.yml` runs both commands on every push.

**What the scan found.** Three faults that were already in the site. Fixing what is there is allowed under section 34, so I fixed them.

1. **The deck's two buttons.** A screen reader was told "Previous project: Inventory Management PWA" while the button showed "Prev: Inventory Management PWA". Someone who speaks commands to their computer says what they see, and the spoken name has to contain it. The names are now "Prev: …" and "Next: …". The words on the buttons are unchanged. Fixed in the site and the mockup.
2. **The résumé sheet in the dark theme.** The sheet stays white in the dark theme, and its text had turned light with the rest of the page: near-white on white. The cause is in how the build writes the colours, so the mockup never had it. The sheet now keeps its dark ink. Nothing links to the sheet, so few readers would have met this.
3. **The addresses on the résumé sheet.** The email, GitHub and LinkedIn links were 17px tall, and the standard asks for 24px to press. They are now 26px, and on a phone, where they wrap, the lines sit a little further apart. The printed sheet does not move: in print the addresses are on one line and the row keeps its height.

**Item 11: the README.** It no longer opens with the scaffolder's text. It says what the site is, that it was built with an AI coding agent from a written brief, how to run it, where things are, how to edit the content, what the checks do and what they do not cover, and why each dependency is there. The sections on the résumé PDF, the portrait and the credits are kept. `docs/adr/` has four short decision records: one rule decides what is public, every page is built ahead of time, the share picture is drawn when the site is built, and one check script with a smoke test on the built site.

**Item 12: stale lines in the mockup.** The Tools row of the mockup's résumé sheet matches the content again, and the comment at the top of the file says the résumé is a PDF download. A script compared the sheet with the content files: 15 lines, none missing.

**What it costs**

- Two new tools for development: Vitest for the unit tests, and the axe scanner for Playwright. Vitest needs newer Node types, so `@types/node` moved from 20 to 24. Nothing was added to what a visitor downloads.
- Two font files, 71 KB together, are in `assets/fonts/` with their licences. The share picture cannot use the fonts the pages load.
- The share picture's colours are a copy of the light theme's tokens. If the tokens change, the copy has to change with them.
- CI downloads a browser on every run.
- A screen reader now says "Prev" for the first deck button, not "Previous".
- The share picture puts "Full-Stack Software Developer" under a headline that begins "Full-stack developer". The structured data gives "Junior Full-Stack Developer", because there the title sits beside your employer's name and has to be the title you hold there. These are the three titles of item 5, in two new places.

**Not changed.** The page's design and its wording. The content files. The résumé PDF, which was not printed again because the printed sheet is the same. No item from 2 to 8 in section 34.

**Still yours to decide**

1. **The site's address.** *Settled 19 Dec 2026: `https://portfolio.xjor.dev`. See the end of this section.* Until `SITE_URL` is set, the canonical address, the share picture's address, the sitemap, `robots.txt` and the structured data all say `http://localhost:3000`. This is the domain question from section 35, and it has to be answered before the site is public.
2. **The first push.** *Settled 19 Dec 2026: you said to push, and CI passed on GitHub.* Nothing is pushed, so GitHub Actions has never run the workflow. Before a first push I list every file that would become public, as section 8 of the prompt asks.
3. **Which title the share picture and the structured data carry.** They follow the content files, so they change when you settle item 5.
4. **"Prev" or "Previous".** If the first button should be read out as "Previous", the word on it has to say "Previous" too. That is a change to the wording, so it is yours.
5. **Your email in the structured data.** It is already on the page as a link and in `/resume.json`. Say so if it should come out of this one.
6. **A changelog file.** Parked in section 34.

**Where it stands.** In the site, with the mockup following for the deck's button names. `pnpm check` passes: lint, types, 32 unit tests and the production build. `pnpm test:e2e` passes: 58 tests in headless Chromium at a desktop and a phone size. Both also pass on a clean copy of the repository, installed from the lockfile, which is what CI will do. I looked at the share picture, read the tags, the sitemap, `robots.txt` and the structured data from the built pages, and looked at the résumé sheet in the dark theme. The sheet still prints on one A4 page. The mockup was opened at 360px and 1280px: the deck's buttons carry the right names before and after a press, nothing scrolls sideways and no script error is reported.

Not checked: the workflow on GitHub itself, and how the card looks on LinkedIn, Slack or a job board, because both need the site to be public. Firefox and Safari were not run, the bar colour was not seen on a real phone, and no screen reader was used. Nothing is committed.

**19 Dec 2026: the address is in.** You gave the site's address: `portfolio.xjor.dev`.

- It is one line, `SITE_URL=https://portfolio.xjor.dev`, in a new file, `.env.production`. Every production build reads it, here, in CI and on Vercel. `pnpm dev` does not, so development stays on `localhost`.
- The file is committed, which `.gitignore` now allows for this one file. It holds the public address and no secret.
- No code changed. The canonical address, the share picture's address, the sitemap, `robots.txt`, the structured data and `/resume.json` already read `SITE_URL`.
- This settles item 1 above and item 4 of section 35. The Hosting line in section 3, the README and the prompt say what is now true.

## 37. The tab icon, and the photo opens the mockup · 19 Dec 2026

You asked what to put in the tab icon and chose the single italic "L". Then you asked for the photo to be the portrait's default. Both change a part that is already there, so section 34 does not hold them back.

**What changed**

- **The tab icon** (`src/app/icon.svg`). It is one "L" in Nunito extra-bold italic, in ink on a white card with the ink outline and the hard lavender shadow: one of the site's cards, small. The letter is a drawn shape taken from the font file, so it looks the same on every computer. Before, it was "LL" as live text on a lavender square, in whatever rounded font the computer had.
- **The mockup opens with Photo** (`docs/design-reference.html`). It opened with Sketchy. The Portrait switch and `?portrait=` work as before, and the four drawings are still there.

**What it costs**

- Git ignores the photo, so it is on this computer only. Anyone else who opens the mockup sees the dashed box in the hero until they press one of the drawings.
- The panel's dressing was drawn to go round a drawing. Round the photo, the ゴゴゴ and the speed lines read as stickers on a photograph, as section 33 said.
- The mockup has no tab icon of its own. The new one shows on the site only.

**Not changed.** The site's portrait, which is still the sketch (`public/profile.jpg`). The share picture and the structured data use that file, so they show the sketch too. The script, the four drawings and `.gitignore`.

**Still yours to decide**

1. **The photo on the site.** *Settled the same day: you said yes. See the end of this section.* This is item 2 of section 33. The site needs a cropped, smaller copy of the photo as `public/profile.jpg`. That file is committed, so the photo becomes public in the repository and on the site, and it also becomes the picture on the share card. I have not done it.
2. **The lettering and the speed lines round the photo.** Keep them, or take them off when the picture is the photo.

**Where it stands.** The icon is in the site and the default is in the mockup. The production build passes and the smoke test passes, 58 tests, one of which asks for `/icon.svg`. I looked at the icon at 16, 32, 64 and 128px on white, on a dark tab bar and on a grey one, beside the old one: the letter reads at every size. The mockup was opened in headless Chromium at 360px and 1280px: it opens with Photo pressed and the photo loaded, pressing Sketchy brings the sketch back, `?portrait=sketch` opens with the sketch, nothing scrolls sideways and no script error is reported. The icon was not seen in a real browser tab, and Firefox and Safari were not run. Nothing is committed.

**Later the same day: the photo is on the site, and a project's links open in a new tab.** You said yes to the photo, and asked that pressing a project's link open a new tab and leave the page where it is.

- **The photo.** `public/profile.jpg` is now the photo itself: the same head and shoulders as the drawings, 640 by 800, 53 KB. The camera's own data is not in the file. It is made by a fifth choice in the script, `pnpm portrait --style=photo`, so it can be made again. `--all` leaves it out, because the mockup reads the original.
- **What follows it.** The hero, the share card and the picture named in the structured data all read that one file, so all three show the photo.
- **The original stays private.** `docs/portrait/source.jpg` is still ignored by git. Only the cropped copy becomes public, and only once this is pushed.
- **The links.** Each project's links (Repository, Download, Live site, Live demo) open in a new tab, in the site and the mockup. The pill looks the same. A screen reader is told "opens in a new tab" after the link's name.
- **Not changed.** The ゴゴゴ and the speed lines round the picture, which are still item 2 above. The LinkedIn and GitHub links under Contact, which open in the same tab as before.
- **Checked.** `pnpm check` and the smoke test pass, 32 and 58 tests. On the built site at 1280px and 360px: the hero shows the photo, all five links carry the new-tab setting, pressing Repository opened a second tab on GitHub and the portfolio stayed where it was, nothing scrolls sideways and no script error is reported. I looked at the hero and at the share card. In the mockup the five links carry the same setting and no script error is reported. Firefox and Safari were not run. Nothing is committed.

**The demo's address moved.** You asked for the Inventory PWA's demo link to go to `pantry.xjor.dev`.

- The Live demo pill now opens `https://pantry.xjor.dev/`, in the site and the mockup, and the prompt follows. Section 35's table keeps the address as it was on 11 Dec 2026.
- Opened signed in to nothing: the new address loads, as "Pantry · Stock up before the rain", and its first screen is still "Sign in with Google". So the label stays "Live demo (sign-in needed)".
- The old address, `https://inventory.xjor.dev/`, no longer opens: the browser reports a certificate error.
- The card still calls the project "Inventory Management PWA", while the app now calls itself Pantry. The name is yours to change.

## 38. The pipeline deploys production · 22 Dec 2026

You asked for a CI/CD workflow. The site already had both halves: CI on every push, and Vercel, which you had connected to the repository and which was deploying `main` to `portfolio.xjor.dev` by itself. What was missing was the link: Vercel deployed whether or not the checks passed. I asked how to tie them, and you chose to deploy from GitHub Actions. This is how the site is delivered, not a new part of the page, so section 34 does not hold it back.

**What changed**

- **A deploy job** in `.github/workflows/ci.yml`. It runs on `main` only, and only after the check job passes. It builds the site on GitHub's runner and uploads that build to Vercel as production.
- **`vercel.json`** switches Vercel's automatic deploys off for `main`, so the site is not deployed twice and nothing goes round the checks. Every other branch still gets its preview from Vercel. I had said previews would stop; turning the setting off for `main` alone keeps them.
- **A run on `main` is no longer cancelled** by a newer push, so a deploy that has started finishes.
- The README has a Deploys section, and `docs/adr/` has a fifth record.

**What it needs from you.** Three secrets in the repository's settings on GitHub, under Secrets and variables, Actions. I cannot make them: the token is yours.

1. `VERCEL_TOKEN`: an access token from Vercel, under Account Settings, Tokens. Limit it to this project.
2. `VERCEL_ORG_ID` and `VERCEL_PROJECT_ID`: run `vercel link` in this folder, then copy `orgId` and `projectId` from `.vercel/project.json`.

**What it costs**

- **The order matters.** Once `vercel.json` is on `main`, Vercel stops deploying `main`. If the secrets are not there yet, the deploy job stops with a message and production stays at what it last showed. The site stays up. It just does not update until the secrets are in.
- A token for your Vercel account is kept in GitHub.
- A push to `main` builds the site twice.
- A preview is not gated by the checks.

**Not changed.** The site, the mockup and the checks themselves.

**Still yours to decide**

1. When to add the secrets, and when this reaches `main`. Add the secrets first.
2. Whether `main` should also refuse a merge whose checks failed. The deploy is gated without it. The rule would keep `main` itself clean.

**Where it stands.** Written, not committed and not pushed, so GitHub has not run it. The workflow file and `vercel.json` both parse. I ran the build step, `vercel build --prod`, on a clean copy of the repository on this computer with no Vercel account involved: it finished, and the build it made has an open `robots.txt` and the site's address in the sitemap. The two steps that talk to Vercel, fetching the settings and uploading the build, need your token and were not run. The deploy job has therefore never run from start to finish. The first push to `main` after the secrets are in is its first real test.

