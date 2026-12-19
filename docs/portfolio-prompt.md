# Build my portfolio site

You are going to build my personal portfolio site with me. I'm Lemnuel Lumaban, a full-stack developer in Manila. The site has one job: show people who hire for full-stack and backend-leaning roles what I can do. It has two readers. A recruiter gives it 30 seconds on a phone and needs to know who I am, what I do and how to reach me. An engineer gives it three minutes and wants to see how I make decisions.

Work in this order. Each step ends with me, so don't run ahead.

1. Read this whole file, then tell me in a few lines what you understood and anything that looks contradictory.
2. Interview me (section 6). No site code yet.
3. Write the brief to `docs/brief.md` and wait for my approval.
4. Scaffold the project and build the top of the page only: the header and the hero with my portrait. Show it to me and wait for feedback.
5. Build the rest in milestones, verify it and hand over (sections 8 and 9).

If `docs/brief.md` already exists, it holds my answers. Read it, don't repeat the questions it answers, and pick up at the first step that isn't finished.

If you have a dedicated tool for asking me questions, use it. If you can't run commands or edit files, give me the commands and file contents to apply myself.

## 1. Who I am

I'm a backend-leaning full-stack developer who takes features from requirements to release. The thread through my work is what happens when things go wrong: a dropped call recovers, a retried payment is charged once, a bad deploy rolls back with one command, a failed save undoes itself, an app keeps working offline. Around that sits the work that makes a team dependable: tests, the release process, an architecture standard and the documentation. My title is junior, and I already lead technical decisions on my team.

I am not a visual or creative-coding developer. The site should win on clarity and engineering judgment. The theme in section 3 gives it character, and it must never get in the way of either. The site should also be a work sample in itself: typed content, tests, CI and a short decision log, because that is how I work.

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

- Led technical decisions on my team, defined feature requirements and planned work in Scrum sprints.
- Owned the technical documentation: system design, architecture decision records, product requirement documents, and API integration guides for the mobile and admin teams.
- Built and extended core features, including an integration with the national health insurer's primary-care programme, digital prescriptions with QR verification, and Google and Apple sign-in.
- Co-developed teleconsultation using WebRTC with WebSocket signalling, TURN relay support, dropped-call recovery, and real-time doctor availability over Redis Pub/Sub and Server-Sent Events.
- Secured subscription billing on a payment provider's card vault, so that payments and renewals are reliable, idempotent and enforced on the server.
- Improved reliability and performance: fixed production timeouts, hardened background jobs and reduced frontend bundle size.
- Drove HIPAA-aligned security work: access control, protection for secrets and patient data, rate limiting and dependency vulnerability management.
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
- Link: the live site, `https://retirewellsrrv.com/`. The client agreed to it on 11 December 2026. The words about the project still don't name the client.

**Inventory Management PWA, personal. May 2026.** Stack: Next.js, Supabase, Gemini AI.

- A Progressive Web App for household inventory: stock levels, low-stock alerts and auto-generated shopping lists.
- A conversational AI assistant with streaming responses that answers from live inventory data ("what can I cook?", "what should I buy?").
- Server-side authentication with middleware-based session refresh and role-based route protection.
- Full test coverage with Jest 30 and React Testing Library, including a custom automated QA agent for reporting.
- Links: the repository, `https://github.com/XjorLml/Inventory`, and the live demo, `https://pantry.xjor.dev/` (it was `https://inventory.xjor.dev/` until 19 December 2026). The demo opens on a Google sign-in, so its link says "sign-in needed".

**Duewise, an offline bill and due-date tracker, personal. November 2026.** Stack: C#, .NET 10 MAUI, SQLite, xUnit, GitHub Actions.

- An offline-first Android app for bills, subscriptions and recurring payments, with a dashboard, calendar and data backup.
- Local reminder notifications with quick payment actions. Works fully without a connection.
- A layered MVVM design that separates business logic from the UI and data layers, with versioned database migrations.
- Automated tests and CI with xUnit and GitHub Actions, plus a signed release pipeline for Android builds.
- Built with a spec-driven, AI-assisted workflow: acceptance criteria, architecture decision records and test-first practice.
- Links: the repository, `https://github.com/XjorLml/Duewise`, and the download, `https://github.com/XjorLml/Duewise/releases/latest`, which opens the newest release with the signed APK attached.

**Education**

- BS Information Technology, major in Mobile and Web Applications. National University Manila. April 2023 to June 2025. Dean's Lister.
- Diploma in Information and Communications Technology. Polytechnic University of the Philippines. June 2019 to October 2022. President's Lister and Dean's Lister.

## 3. Design

The design has two layers. The structure is how my career is organised. The theme is how it looks and reacts. `docs/design-reference.html` shows both: open it in a browser and press things. It is a picture of the design, not code to copy. Its Tokens screen lists every value, and the custom properties on `.site` in its CSS are the tokens.

Both layers serve the two readers. If a detail of either slows the 30-second reader down, drop the detail.

### Structure: Release Notes

The site presents my career the way a well-kept project presents its changes. Each role is a dated block. Each thing I did is an entry tagged Added, Changed, Fixed or Security, the headings from [Keep a Changelog](https://keepachangelog.com). There are no version numbers: dates are the key.

I chose this for two reasons. Releases, security work and documentation are what I own at work, so the form matches the content. And a changelog is still a dated timeline, so a recruiter who has never seen one can read it.

**The page, roughly.** The site is one long page. The sketch uses the wording I settled on.

```
Lemnuel Lumaban          Projects  Experience  About   ◐
─────────────────────────────────────────────────────────────
Full-stack developer who owns the parts
that have to work.

A shipped, imperfect thing gets real information.
An unshipped, 'perfect' thing gets only your imagination.

Manila, PH · UTC+8                  [Email me] [↓ Résumé]

[ my portrait, a manga panel: beside the words on a wide
  screen, above them on a phone ]

PROJECTS                                          #projects
One full preview per project, newest first:
Duewise · SRRV visa platform · Inventory Management PWA

EXPERIENCE                                      #experience
Both roles with their tagged entries, then education

ABOUT                                                #about
A few sentences in my voice

STACK                                               #stack
A carousel of icons in seven groups, drifting       ‖ ‹ ›

CONTACT    Email · LinkedIn · GitHub               #contact
─────────────────────────────────────────────────────────────
Deployed 4 Dec 2026 · a1b2c3d · /resume.json · Back to top ↑
```

**Tags.** Use only these four. A résumé bullet that covers two things can become two entries.

- Added: something new I built.
- Changed: something existing I improved or restructured.
- Fixed: a fault I removed.
- Security: access control, secrets, rate limiting, payment safety.

**Project previews.** Projects are the focus of the site. Each one gets a preview card with five parts: a one-line summary, a description of the app (what it is and what it does, in two or three sentences), its links, how it is built, and the stack. A link shows only when I've given you a URL for it. Show nothing for a missing link, and never invent one. A project's link opens in a new tab (19 December 2026), so the page stays open, and says so to a screen reader. The previews sit in the Projects section of the page, newest first. They are a deck (10 December 2026): the newest preview is on top and the others are tucked behind it, drawn as two card edges with the screentone under the last. Prev and Next under the deck deal through the previews and wrap around; each button says which project it brings up, in its label always and in words from 46rem. The label begins with the word on the button ("Prev: …", "Next: …"), so a spoken command matches what is seen. Nothing slides: the top card changes at once, and a card taller than the screen is brought back to its top. Each card says where it is in the deck (1 / 3). Every preview stays in the page: with scripting off they are listed one under another and there are no controls.

**Path lines.** These belong to the case studies and are archived with them (see below). Each case-study header carries one line in everyday words: what goes wrong, then what happens instead. Use one only where it is literally true, and describe designed behaviour, never an incident at an employer. Where none fits, write a plain one-line outcome. Set the first half in grey and the second half in extra-bold italic, with a round arrow button between them. The button plays the line as a short reaction (see Reactions).

**Pages**

The site is one long page. I asked for this on 5 December 2026: a visitor scrolls through everything, and the nav jumps to a section. On 7 December the résumé became a PDF download: the page shows no résumé sheet, and the hero's second button, a down icon then the word Résumé, downloads `/resume.pdf`. Résumé is not in the nav.

| Route | What it does |
|---|---|
| `/` | The whole site, in this order: hero with my portrait, Projects, Experience, About, Stack and Contact. |
| `/resume.pdf` | The résumé as one A4 page, printed from the same data by `pnpm resume:pdf`. Its links carry `download="Lemnuel-Lumaban-Resume.pdf"`. |
| `/resume` | The sheet the PDF is printed from. Nothing links to it and it is kept out of search. |
| `/resume.json` | The same data as JSON. |
| Not found | A 404 that stays in voice. |

Optional pages, decided in the interview: `/notes` (short MDX posts) and `/uses`.

**How the one page works**

- Each part is a `<section>` with its own id (`projects`, `experience`, `about`, `stack`, `contact`) and an `h2`. The page has one `h1`, the headline.
- Projects comes before Experience, because projects are the focus.
- The nav links are real links to `#top`, `/#projects`, `/#experience`, `/#about` and `/#contact`, so they work with JavaScript off. Contact joined on 8 December 2026, and Home, the first link, on the same day. Home is the word from 34rem and a drawn house on a phone, with the word kept for a screen reader. Where five links cannot fit one row (the smallest phones, once About has text), the house is left out. The nav has no Résumé link. My name leads to the top as well, and so does "Back to top" in the footer.
- The Stack is a carousel of icons, with each item's name under its icon. I asked for this on 7 December 2026. It has seven groups: Languages, Frontend, Backend, Database, Testing & automation, Deployment and Tools. It is a plain sideways scroller with two arrow buttons, so a swipe, the arrow keys and JavaScript-off all work. It drifts on its own and loops, slowly enough to read, with a pause button. It waits while the pointer is on it or it has focus, and never drifts under `prefers-reduced-motion`. Icons come from Simple Icons (CC0) and are drawn in the ink colour. An item with no icon there is lettered, never left out.
- The résumé is not shown on the page. `/resume.pdf` holds one plain sheet rendered from the same data; the mockup's Résumé PDF screen shows it. `/resume` is that sheet as a page nothing links to, and `pnpm resume:pdf` prints it to `public/resume.pdf` with headless Chrome, failing unless it is one page (decided 8 December 2026; before that the plan was to make the PDF at build time). Run it whenever the résumé's content changes.
- The header stays in view while the page scrolls. It is one row from 42rem. Below that only the row of links stays, and the row with my name scrolls away. A jump, and keyboard focus, land clear of it (`scroll-padding-top`).
- The header marks the link for the section under it (`aria-current="location"`) with an ink line and a tinted fill, and no shadow. This is a state, not an effect. The hero marks Home. A part of the page with no link of its own, the Stack, marks nothing. A pressed link is marked at once, before the scroll finishes. At the end of the page the last link is marked, because on a tall window the last section never reaches the header.
- A jump lands the section's heading clear of the header. It scrolls smoothly, and at once under `prefers-reduced-motion`.
- If `/projects`, `/experience` or `/about` has ever been published, redirect each to its section. Redirect `/resume` to `/resume.pdf`.

**Case studies are archived for now.** Build no case-study page and link to none. Keep any that are already written as drafts. When I bring them back, each lives at `/work/[slug]`, is written in MDX, runs 150 to 250 words and follows one structure:

1. Title and path line.
2. Facts: where, when, the stack, and a note where details are generalised.
3. What it is.
4. What I did.
5. How it works: one small step diagram.
6. Result: measured if I gave you numbers, described if not.

**Two small details that carry the structure**

1. A build stamp in the footer: the deploy date and short commit hash, read at build time.
2. `/resume.json`, linked from the footer. One typed source feeds the pages, the résumé PDF, the JSON and the social image.

### Theme: anime-inspired, after Sakuga VFX

The main reference is the Sakuga VFX gallery, https://sakuga-vfx.vercel.app/gallery/ (`finktheartist/sakuga-vfx`, MIT licence). It is a set of ordinary controls that are plain at rest and react like an anime cut when you use them: a press squashes the control on a spring, drawn effects fly off it, and one manga sound-effect word lands on the hit.

It suits my work because the thread in section 1 is the moment something goes wrong, and these controls are built around the moment something happens. The path lines on my case studies play exactly that moment: the problem is struck through and the outcome lands. They are archived for now and come back with the case studies.

**Visual system**

- Colour: white paper, deep indigo ink, one flat lavender for shadows and highlights, violet for the focus ring, and one accent (sakura pink by default). Every shape is two flat tones and a line: no gradients, blur or glass. The dark theme is the same drawing on deep indigo paper. The site opens in the light theme every time, whatever the system setting, and has a toggle for dark.
- Contrast: all text meets WCAG AA in both themes. The reference's grey-violet is too light for small text (3.7:1), so muted text is darker. The accent is never a text colour, because pink on white is about 2.8:1. For the same reason the focus ring is violet, not pink.
- Shape: three outline weights. Controls, the portrait panel in the hero and the project previews get a thick ink outline (3px). Tags, the small stamp and dashed boxes get 2px. Every other card, the two roles in the Experience section included, gets a thin line (1.5px). Education gets a dashed line. Corners are rounded (15px on controls, 18px on cards, 12px on stamps), and quieter links are pills.
- Shadows (8 December 2026): a solid hard shadow (6px 7px, no blur) means "press this", so only buttons, the path button and the filter tabs have one. Things that are only printed get the same offset as dotted screentone: the big cards, the stamps and the section titles. Nothing else has a shadow.
- States: under the pointer a button's shadow turns violet; while pressed its fill changes. Neither is a movement, so both hold under reduced motion and before the effects load. A pill's outline goes from a mid violet-grey that reaches 3:1 (`--edge`) to ink. Pills and round buttons are 2.25rem tall, and 2.75rem on a touch screen.
- Space: one scale of ten steps (0.25, 0.5, 0.75, 1, 1.25, 1.5, 2, 2.5, 3 and 3.5rem) for every margin, padding and gap between parts. The values inside a small part are its own. A card holds its text 1.25rem from its edge, 1.5rem when wide. Two-column blocks all split 1.12 to 0.88.
- Type: an extra-bold italic display face for headings, buttons, tags and path-line outcomes, and a plain sans for reading. The default pairing is Nunito with Inter, loaded through `next/font`. Mono is for code only. Ten sizes, each a token: the headline (3.375rem wide, 2.25rem on phones), section titles (2.5rem, 1.875rem), a project's name 1.75rem, titles 1.375rem, lead 1.125rem, long reading 1.0625rem, body 1rem, lists 0.9375rem, small 0.875rem and meta 0.8125rem. Nothing is smaller. In the dark theme body text is weight 400, not 500, because light text on dark spreads.
- Tags: the four words are told apart by fill, not by four hues: solid ink, outline, lavender, and the accent for Security. A tag always shows its word, so fill is never the only signal. The accent appears nowhere else at rest; the wedges of a reaction are the only other pink.
- Icons: drawn, never typed, with a 2.4 stroke: one arrow turned for each use, a sun and a moon on the theme button, a play triangle on the path button. Section titles sit on a slanted band: ink in the light theme, lilac in the dark one.
- Layout: phone first, one long page. The hero's words sit beside my portrait when there is room (from 58rem), and under it on a phone. The line under the headline is my motto (10 December 2026): "A shipped, imperfect thing gets real information. An unshipped, 'perfect' thing gets only your imagination." Each sentence keeps to its own line where there is room. It is `motto` in `src/content/profile.ts`. It took the place of "I build for the moment things go wrong: the dropped call, the retried payment, the bad deploy.", which is still `subline` there: the résumé and the page's description use it, and the hero falls back to it when there is no motto. Until 8 December 2026 a current-role card held that place; the current role is now only the first entry under Experience. A project preview puts the app on the left and how it is built on the right on wide screens, and stacks them on phones. Experience hangs its dates in a left margin on wide screens and above the card on phones. Each section opens with a large heading and generous space above it, so the page reads as chapters. Case studies sit in one column 60 to 72 characters wide.
- Images: none required. The design has to look finished with text alone, because I may have no screenshots I'm allowed to show. The one exception is each school's seal on its Education card (7 December 2026), in full colour on a white tile in both themes. The seals are public domain, from Wikimedia Commons, and live in `public/schools/`. The second exception is my portrait in the hero (8 December 2026): a manga panel, 4:5 and cut a little out of square, with an ink outline and screentone, not a pressable part. It is 18rem wide beside the headline on a wide screen, with printed speed lines behind it, and 9rem wide above the headline on a phone. The picture is drawn from a photo by `pnpm portrait` in the site's palette. The script has four styles (9 December 2026): `sketch`, a rough, chaotic sketch (lines gone over three times, scribbled hatching, colour off its outline, focus lines, brush strokes and ink spatter behind); `anime`, the photo's own colours in soft two-tone anime shading with a glowing backdrop; `chibi`, a big head, big eyes and a small body drawn as a flat sticker; and `araki`, flat colour, solid inked shadows and a ruled sunburst. Each is a filter over the photo, not a drawing by hand. The site uses `sketch`; the design reference shows all four under its Portrait switch, from the files `pnpm portrait --all` writes to `docs/portrait/`. The traced ゴゴゴ lettering sits still across the picture's lower corner (beside it on a phone). It is always `public/profile.jpg`, and the page asks for it with a fingerprint of the file (`/profile.jpg?v=…`, set in `next.config.ts`), so a redrawn picture is never served from a cache. While the file is missing the site publishes nothing in that space, and development shows a dashed box. Draw each case-study diagram in HTML and CSS as numbered boxes joined by arrows, with an ordered list underneath.
- The résumé sheet in the PDF is plain and light, and nothing in it reacts.

**Reactions.** The rules come from the reference:

- Plain at rest. Nothing animates on load, on scroll or while idle. Scrolling to a section after a press is fine. Fading or sliding content in as it scrolls into view is not.
- The state changes at once and the effect only decorates it. Nothing a reader needs depends on an effect, and the site is complete with JavaScript off.
- At most one sound-effect word in a reaction, on the hit. The words are decoration: hide them from screen readers and never let one carry meaning.
- Effects leave by shrinking, never by fading. Motion comes from springs, not easings.
- No characters, mascots, screenshots from shows or fan art.
- With `prefers-reduced-motion` set, every effect is dropped and every state still changes.

| Control | Reaction |
|---|---|
| "Email me" | The full impact. It squashes while held. On release it inverts for one frame, a burst goes off behind it and clouds roll off the corners, with ドン (a heavy impact). |
| The play button in a path line, one on each project card (the case-study ones are archived) | A slash strikes through the problem, then the outcome pops with a burst behind it and one word: カチッ (a click) for "charged once", ズザッ (a skid) for "one-command rollback", シュッ (a swish) for "the change undoes itself", ポン (a pop) for "the call recovers", ドン for "one response shape, logged". |
| The theme button | A small squash, three wedges and a glint. The theme changes at once. It shows a sun in light and a moon in dark, is named "Dark theme" and carries `aria-pressed`. |
| "Copy address" | A small squash, three wedges, a glint and カチッ, kept off the address and inside the card. The label says "Copied" at once. If the browser refuses the copy, the label says "Couldn't copy" and the address is selected, so the reader can copy it by hand. |
| A nav link | A small squash and three wedges at its corner. Then the page scrolls to the section, and when the scroll settles three wedges fly off the section's heading, so the eye finds where it landed. Ordinary scrolling never plays this. |
| Every other link | A small squash and three wedges at its corner. |

Nothing else reacts.

**Leave out:** terminal emulators, IDE or desktop clones, 3D, anything that animates on its own (the Stack carousel is the one exception I asked for), bento grids, typing effects, skill bars or percentages, logo walls, gradient blobs, glass effects, stock illustrations, anime characters or artwork from any show, sound, carousels other than the Stack, scroll hijacking and loading screens.

## 4. Templates to learn from

These are popular open-source portfolio templates worth learning from. Star counts are from GitHub on 4 December 2026. Borrow the pattern named in the last column. Don't copy their code, layout or visual identity, because my design is section 3. If you do reuse code, follow that repository's licence.

| Repository | Stars | Borrow |
|---|---|---|
| `leerob/next-mdx-blog` | 7.6k | The closest match to my stack (Next.js, `@next/mdx`, Tailwind, TypeScript). Content-first pages with almost no chrome. |
| `BartoszJarocki/cv` | 9.7k | One typed data file drives a print-friendly CV. This is the model for the résumé PDF. |
| `magicuidesign/portfolio` | 1.6k | A whole site editable from a single config file. |
| `ncdai/chanhdai.com` | 2.4k | Thorough SEO and sharing: JSON-LD, sitemap, robots, generated social images, `/llms.txt`. |
| `once-ui-system/magic-portfolio` | 1.4k | MDX project pages and a deliberately calm design without heavy animation. |
| `randifajar/developer-portfolio` | 450 | A backend engineer's portfolio. Content validated at build time, records marked public or sanitized, and one `check` command as the release gate. |
| `timlrx/tailwind-nextjs-starter-blog` | 10.6k | MDX blog conventions: frontmatter, tags, code blocks. Only relevant if Notes is in scope. |
| `bchiang7/v4` | 8.3k | The most-copied developer portfolio: an experience list by role and an archive table of everything built. Layout ideas only. |

For more examples, browse `emmabostian/developer-portfolios` (27.9k stars).

The theme's reference is a component set, not a template: `finktheartist/sakuga-vfx` (MIT, about 1.5k stars on 5 December 2026). The site's own effects library, `src/vfx/`, grew from its core. Section 5 says how.

## 5. Stack and engineering rules

**Stack:** Next.js (App Router), React, TypeScript, Tailwind CSS, and MDX through `@next/mdx`.

- **Scaffold fresh.** Run `create-next-app@latest` in this folder, with pnpm if it is installed. Check `--help` first, then choose TypeScript, Tailwind, the App Router, a `src/` directory, a linter and `AGENTS.md`. If the scaffolder refuses the folder, tell me which file is in the way and ask. Don't move or delete my files.
- **Use the versions the scaffold installs.** On 4 December 2026 that meant Next.js 16.5, React 19.3 and Tailwind 4.3. Don't pin older versions from memory, and don't move to a newer TypeScript major than the scaffold chose.
- **Read before you write.** The scaffold creates `AGENTS.md`, which points to version-matched docs in `node_modules/next/dist/docs/`. Read the guides for whatever you're about to touch: MDX, metadata, fonts, scripts, route handlers, static generation. The installed Next.js differs from what you remember.
- **MDX.** Use `@next/mdx`. Don't use `next-mdx-remote`, whose repository is archived, or Contentlayer, which has not shipped since 2023.
- **Content is data.** Structured content (profile, roles, projects, skills, education) lives in typed modules under `src/content/` and is parsed with Zod on import, so a malformed entry fails the build. A project carries its summary, its description, its "how it's built" points, its stack and optional links. Long-form content (case studies, notes) is MDX with typed metadata. Every entry and case study has a status (draft or published) and a visibility (public, sanitized or private), and only published, non-private items are built. One function decides what is public. Pages, the résumé, the JSON and the social image all read through it, and a unit test proves that a draft or private item reaches none of them. Editing content should never mean editing a component.
- **Static by default.** Every page is statically generated. Use Server Components, with a Client Component only where the browser is needed.
- **Few dependencies.** Start from the framework, Tailwind, `@next/mdx` and Zod. The effects library in `src/vfx/` is the one addition the design asks for. It is the site's own code, grown from Sakuga VFX. Add a component library, animation library or icon pack only if you can justify it in one line in the README.
- **Tokens first.** Tailwind 4 is configured in CSS. Define colours, type scale, spacing scale, outline weights, radii, shadows, the tap height and the layers as theme tokens before you build any component, and use them everywhere. Take the values from the mockup. A token that changes with the window or the pointer is set outside the CSS layers, beside the tokens: a rule inside a layer never overrides the unlayered `:root`.
- **Accessible.** WCAG 2.2 AA: semantic HTML, a skip link, visible focus, labelled controls, checked contrast and reduced-motion support.
- **Shareable.** Per-page metadata, canonical URLs from a `SITE_URL` variable, a generated social image in the site's style, a sitemap, robots rules and JSON-LD for a person. Add RSS only if Notes exists.
- **One gate.** A single `check` script runs lint, type-check, content validation, unit tests and a production build. A Playwright smoke test opens every route against the production build, fails on console errors and runs an axe accessibility scan. GitHub Actions runs both on every push. Set the script and the CI up with the scaffold, so the home page is already checked when you show it to me.
- **The repository is part of the portfolio.** Write a README (what this is, how to run it, how to edit content, what the checks are), short decision records in `docs/adr/` for the three to five real decisions you make, a `CHANGELOG.md` for the site itself, and small commits with clear messages.

**Reactions: how to build them**

- **Use the site's own library.** The effects live in `src/vfx/`: a TypeScript library with no dependencies, grown from the core of Sakuga VFX. Read its `README.md` before you start, and keep its `LICENSE` beside it. I asked for this on 8 December 2026. Before that the site loaded Sakuga's component files unedited from `public/sakuga-vfx/`. The mockup still does, from `docs/vendor/sakuga-vfx/`.
- **Load it after the page is usable,** as a file of its own, so nothing on the page waits for it. A control must work before it arrives.
- **No Sakuga toggle.** It carries 43 painted frames and weighs about 500 KB. The theme button is a plain button with the small reaction.
- **Links stay links.** Navigation needs real `<a>` elements that work with JavaScript off. Draw links and buttons with CSS, then add the reaction on top from the library. Each reaction is a small custom element wrapped around the real control: `<rx-link>`, `<rx-path>` and `<rx-copy>`, in `src/reactions/`. The tag filter is a row of real buttons too.
- **The keyboard gets the press too.** A control squashes while a pointer holds it and while its key does: Enter, and Space on a button.
- **Use the library's clock.** Delays go through `vfx.later`, not `setTimeout`, so a test can stop the clock and step a reaction frame by frame.
- **Effects are drawn on a canvas,** so their colours are set in script (`vfx.palette`), not in CSS. Set the palette for each theme. In the dark theme give bursts a dark fill, or light text on a burst becomes unreadable for a moment.
- **Measure the words, not the box,** when an effect is placed around text that can wrap.
- **Ask before you install the Sakuga skill** (`npx skills add finktheartist/sakuga-vfx`) or anything else that changes how you work in this folder.
- **Credit it.** Name Sakuga VFX and its licence in the footer and the README. The sound-effect words are its lettering, kept as data in `src/reactions/words.ts`.

## 6. Interview

Ask before you build. The rules:

- Take one area per turn, with at most four questions.
- Give me a draft or options to react to. Don't ask open-ended taste questions.
- Every question below has a default. I can answer "default" to one question or to a whole area.
- Don't ask anything sections 1 to 5 already answer.
- If I say "quick", ask only the starred questions and apply the defaults to the rest.
- After each area, repeat my answers back in one line.

**A. Goal and direction**

1. ★ What should the site get me in the next six months: a full-time role, freelance clients, or both? (Default: a full-time role.)
2. ★ What do I want more of in my next role: backend and real-time systems, product-focused full-stack work, or leading a team's technical direction? (Default: backend-leaning full-stack.)
3. Who is reading: Philippine companies, international remote teams, or both? This decides whether local terms need a few words of explanation. (Default: both, with local terms explained.)
4. What one action should a visitor take: email me, message me on LinkedIn, book a call, or open the résumé? (Default: email, with the résumé as the second button.)

**B. Positioning and voice**

1. ★ Give me your read of my profile and three headline options, then let me pick or edit. Include these two: "Full-stack developer who owns the parts that have to work." and "I build for the moment things go wrong: the dropped call, the retried payment, the bad deploy."
2. Voice: plain and direct, warm, or a little dry humour? (Default: plain and direct.)
3. How should the site handle "junior"? (Default: show my exact title on Experience and the résumé, keep it out of the headline, and let the work show the scope.)
4. ★ I'm currently employed. May the site say I'm open to roles? (Default: no availability line.)

**C. Naming and confidentiality**

1. ★ May the site name my two employers and the freelance client? My résumé does, but the site is public. (Default: name the employers, not the client, and describe the work in general terms.)
2. ★ What has to stay out for the healthcare platform and the ERP system: screenshots, internal system names, architecture details, the names of third parties such as the insurer and the payment provider, anything else? (Default: treat both as sanitized. Sanitized means the employer may be named, the work is described in general terms, there are no screenshots, internal names, or patient and customer data, and a third party is described by what it is, not by name.)
3. ★ Do I have real numbers I'm allowed to share, such as response times, bundle size before and after, deploy time, module counts, test counts or user counts? (Default: none. Describe outcomes in words.)
4. Show me the tag you propose for each entry and let me correct them. (Default: your proposal.)

**D. Projects and case studies**

1. ★ For each side project, show me your draft of its one-line summary and its description of the app, and let me fix them. (Default: your draft, kept as a draft until I've read it.)
2. ★ Which links can each project show: a repository, a live demo, a download? Is there anything public for the client project? (Default: link nothing until I give you a URL.)
3. Do I have screenshots I can show? One can sit at the top of a preview. (Default: none. The previews must look finished without them.)
4. The case studies are archived. Do I want any back now? Candidates: teleconsultation with dropped-call recovery; idempotent subscription billing; zero-downtime releases with rollback; the layered architecture standard for the Go backend; SRRV's role-based access and optimistic UI. For each one I bring back, show me a drafted path line to confirm, fix or strike. (Default: none. Keep them archived.)

**E. Design**

Ask me to open `docs/design-reference.html` first. Its switches show the options in questions 2 and 3.

1. Is there anything in section 3 or in the mockup I want changed before you start? (Default: build it as shown.)
2. Theme: light every time with a toggle for dark, follow the system setting with a toggle, light only, or dark only? (Default: light every time with a toggle for dark. Don't read the system setting, and don't remember a switch to dark past the visit.)
3. Accent and typeface. Accent: sakura pink, tangerine or mint. Typeface: Nunito with Inter, Figtree, or Plus Jakarta Sans. (Default: sakura pink, and Nunito with Inter.)
4. How much reaction: as in the mockup, quiet (the small squash and wedges everywhere, with no bursts and no words), or none? (Default: as in the mockup.)

**F. Pages and features**

1. Pages beyond the main page: Notes, Uses? (Default: none. About is a section of the main page. Add Notes only if I commit to three posts, because an empty blog looks worse than no blog.)
2. Contact: an email link, or a form with server-side validation and rate limiting? (Default: a plain `mailto:` link, plus LinkedIn and GitHub.)
3. Small extras, any of: the build stamp, `/resume.json`, `/llms.txt`, a command palette, a tag filter on Experience (the Sakuga tabs, shown in the mockup). (Default: the build stamp and `/resume.json`.)
4. Analytics: none, or a privacy-friendly counter that needs no cookie banner? (Default: none at launch.)

**G. Delivery**

1. ★ Hosting: Vercel, Cloudflare, or my own AWS EC2 behind nginx? (Default: Vercel's free tier. Self-hosting would show off my deployment work, but it costs money and upkeep.)
2. Do I have a domain? (Default: no. Read the site URL from `SITE_URL` so a domain can be added later.) Answered 19 December 2026: yes, `https://portfolio.xjor.dev`. It is `SITE_URL` in `.env.production`.
3. ★ Should the repository be public? (Default: yes, because the code, tests, CI and decision records are part of the portfolio. Section 8 says what happens before the first push.)
4. Should the README say the site was built with an AI coding agent from a written brief? (Default: yes. Spec-driven, AI-assisted work is on my résumé.)

**H. Assets and launch**

1. Which of these can I give you: a headshot, screenshots of side projects, a PDF résumé without my phone number? (Default: none. Make a typographic favicon and social image, and offer `/resume.pdf`, made at build time from the same data.)
2. Is there anything that must never appear on the site? (Default: my phone number, my street address and anything marked private.)

## 7. Content rules

These apply to every file in the repository, not only to pages. The repository may be public.

- **Only true things.** Don't invent employers, dates, numbers, testimonials, links, screenshots or blog posts. Where a page needs something I haven't given you, write `TODO(content): what is needed`, mark that item as a draft so it stays out of the build, and keep a list.
- **No number without a source.** Use a figure only if it is in section 2 or I gave it to you. Otherwise describe the outcome in words.
- **Plain voice.** First person, plain verbs, one fact per sentence. Leave out words like passionate, seasoned and results-driven. Rewrite résumé bullets instead of pasting them. Explain a local term in a few words the first time it appears, and ask me if you aren't sure what one means.
- **Exact seniority.** My title stays what it is, and my experience is never rounded up. Never compare my tenure or seniority with my teammates'. Show the scope as facts.
- **Credit honestly.** Where section 2 says "co-developed", the site says so too.
- **Security wording.** Describe practices I introduced, never weaknesses at an employer. Keep "HIPAA-aligned" exactly as written, and never say compliant or certified. Don't imply that a third party endorses me.
- **Confidentiality.** Apply my answers from interview area C. Employer work defaults to sanitized, as area C defines it. Private items never reach the built site, including the JSON.
- **Privacy.** Publish my email, GitHub and LinkedIn. Never publish my phone number or street address.

## 8. How to work

- **Brief first.** After the interview, write `docs/brief.md`: my answers, every default you applied, the tag for each entry, each project's summary, description and links, and the open `TODO(content)` list. Wait for my approval.
- **The top of the page before the rest.** Build the header with its jump links and the hero with my portrait, with real content and their reactions, run it and show me: screenshots at 360px and 1280px in light and dark if you can take them, otherwise the local URL. Then wait. This is the cheapest moment to change direction.
- **Then milestones,** with a commit after each: the Projects section, the Experience section, About with Stack and Contact, the résumé PDF and JSON, SEO and sharing, tests and CI, README and decision records.
- **Gaps before features.** Finish what is lacking before adding anything new. Section 34 of `docs/brief.md` has the rule, the list of what is lacking and the list of what is parked. If I ask for something new while an item there is open, tell me which items are open and wait for my yes.
- **Look at your own work.** Open each page in a browser at phone and desktop widths, in both themes, before you call it done. For a reaction, stop the clock and read the frames: the hit is clear, nothing stays on top of text, and each effect leaves by shrinking.
- **Ask when the choice is mine:** content, taste, money, or anything public. Otherwise take the simpler option and note it in the brief.
- **Nothing public without asking.** Don't push, deploy, create accounts or buy anything until I say so. Before the first push, list every file that would become public, including this file, the brief and everything else in `docs/`, and wait for my go-ahead. They are working files and may hold things I don't want published.
- **Say what happened.** If a check fails, or you skipped or could not verify something, tell me plainly.

## 9. Done means

- The `check` script passes: lint, type-check, content validation, unit tests and production build.
- The Playwright smoke test passes on every route, with no console errors and no serious accessibility violations.
- Every page works at 360px and 1280px, in both themes, by keyboard alone, with focus always visible.
- Every page is complete with JavaScript turned off, and every link resolves. Controls that need JavaScript, such as the theme button, are hidden when it is off.
- Every reaction has been pressed for real, by pointer and by keyboard, and read frame by frame in both themes at phone and desktop widths. Say which of these you did.
- With `prefers-reduced-motion` set, no effect plays and every state still changes.
- Each nav link lands its section's heading clear of the header at 360px and 1280px, and the header marks the section in view. The same links work with JavaScript off.
- `/resume.pdf` is one A4 page, with no phone number and no street address.
- No `TODO(content)` appears on a published page. Anything still open is listed in your report.
- Lighthouse on mobile scores 95 or more in all four categories, or you tell me you couldn't measure it.
- You give me a hand-over note: what you built, the decisions you made and where they are recorded, what still needs my input, how I add a role, a project or a case study, and how to deploy.
