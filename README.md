# Lemnuel Lumaban · portfolio

The source of Lemnuel Lumaban's portfolio site. It is one page: projects, experience and education, the stack, and how to get in touch. The résumé is a one-page PDF, and the same data is served as JSON at `/resume.json`.

It is a [Next.js](https://nextjs.org) 16 site (App Router, React 19, TypeScript, Tailwind CSS 4). Every page is built ahead of time. There is no database, no analytics and nothing that runs per request.

## How it was built

The site was built with an AI coding agent, working from a written brief. The documents it worked from are in the repository:

| File | What it is |
|---|---|
| `docs/portfolio-prompt.md` | The prompt the agent started from: the facts, the rules and the engineering standards. |
| `docs/brief.md` | The brief, kept as a record. Each change has a dated section: what was asked, what changed, what it cost and what is still the owner's to decide. |
| `docs/design-reference.html` | The mockup, one file that opens in a browser. A change to the design or the wording is made here first, and the site follows. |
| `docs/adr/` | Short records of the engineering decisions. See [Decision records](#decision-records). |
| `AGENTS.md` | The rules every agent session reads first. |

The agent asks before anything that is the owner's to decide: the content, matters of taste, and anything public.

## Run it

It is built and checked with Node 24 and pnpm 11.

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm build    # the production build
pnpm start    # serve that build
```

`pnpm dev` also shows a dashed box wherever content is still missing, and the effects workbench at `/vfx`. The built site has neither.

The site's address is `https://portfolio.xjor.dev`. It is set once, as `SITE_URL` in `.env.production`, and every production build reads it there. The canonical address, the share image, the sitemap, `robots.txt` and the structured data are all written from it. It is read when the site is built, so a change needs a rebuild. `pnpm dev` does not read that file and stays on `http://localhost:3000`. A `SITE_URL` set where the build runs takes its place.

## Where things are

| Folder | What is in it |
|---|---|
| `src/content/` | Everything the site says: the profile, the roles, the projects, education, the stack. |
| `src/app/` | The routes: the one page, the résumé sheet, the 404 page, and the files for sharing and search. |
| `src/components/` | The parts of the page. |
| `src/lib/` | Small functions: dates, the site's address, the résumé as JSON, the structured data. |
| `src/vfx/`, `src/reactions/` | The effects a press sets off, and the library they are built on. |
| `e2e/` | The smoke test. |
| `scripts/` | The two scripts that make `public/resume.pdf` and `public/profile.jpg`. |
| `assets/fonts/` | The font files the share image is drawn with. |
| `docs/` | The brief, the prompt, the mockup and the decision records. |

## Edit the content

The content is in typed files under `src/content/`. Each is checked against a schema (`schema.ts`) when it is loaded, so a missing field or a malformed date stops the build with a message that names it.

| File | Holds |
|---|---|
| `profile.ts` | Name, title, headline, motto, location, email, links, and the stack. |
| `roles.ts` | Each job: its dates, a summary, its entries, and the shorter bullets for the résumé. |
| `projects.ts` | Each project: what it is, how it is built, and its links. |
| `education.ts` | The two schools. |
| `about.ts` | The About paragraphs. While it is empty the section and its nav link are left out. |
| `work.ts` | The case studies. All are drafts for now, so none is built. |

Three rules apply to every item:

- **Status and visibility.** A role, an entry, a project and a case study each have a `status` (`draft` or `published`), and all but an entry have a `visibility` (`public`, `sanitized` or `private`). Only what is published and not private reaches the site. One function decides, `isPublished` in `src/content/index.ts`, and the pages, the résumé and the structured data all read through it.
- **The repository is public, so a draft is not a secret.** A draft or private item stays off the site, and anyone can still read it in these files. Leave out what must not be seen at all.
- **A project link with no address is a reminder.** It shows as a dashed pill in `pnpm dev` and is left off the built site.

After changing anything the résumé shows, print the PDF again with `pnpm resume:pdf` (see [The résumé PDF](#the-résumé-pdf)).

## The checks

```bash
pnpm check       # lint, type-check, unit tests, then a production build
pnpm test:e2e    # the smoke test, against the build that check just made
```

The smoke test needs a browser once: `pnpm exec playwright install --only-shell chromium`.

| Step | What it does |
|---|---|
| `pnpm lint` | ESLint with the Next.js rules. |
| `pnpm typecheck` | Generates the route types, then runs the TypeScript compiler over the site, the tests and the configuration. |
| `pnpm test` | Unit tests with Vitest, in `src/**/*.test.ts`. They validate the content (`src/content/content.test.ts`), prove that a draft or private item reaches neither the page's lists, `/resume.json` nor the structured data (`src/content/published.test.ts`), and cover the date formats, the site address, the sitemap and `robots.txt`. |
| `pnpm build` | The production build. It fails if a page could not be built ahead of time. |
| `pnpm test:e2e` | The smoke test with Playwright (`e2e/smoke.spec.ts`). It starts the built site and opens every page at a desktop and a phone size. A page fails if the browser reports an error, if it scrolls sideways, or if the [axe](https://github.com/dequelabs/axe-core) scan finds a WCAG 2.2 A or AA problem in the light or the dark theme. It also asks for every file the site serves, follows the old addresses, reads the share tags and the structured data, and presses the theme button. |

GitHub Actions runs both commands on every push (`.github/workflows/ci.yml`), and deploys `main` when they pass. See [Deploys](#deploys).

The checks do not cover everything. They run in Chromium only, so Firefox and Safari are not tested. They do not watch the reactions play, and they do not use a screen reader.

## Deploys

The site is on Vercel, at `https://portfolio.xjor.dev`.

- **Production is deployed by the pipeline, after the checks.** The `deploy` job in `.github/workflows/ci.yml` runs on `main` once the check job has passed. It builds the site on GitHub's runner and uploads the result (`vercel pull`, `vercel build`, `vercel deploy --prebuilt`). A push that fails a check is not deployed.
- **Vercel does not deploy `main` by itself.** `vercel.json` switches its automatic deploys off for that one branch, so nothing reaches production around the checks.
- **Previews are still Vercel's.** Every other branch gets a preview from Vercel as before, closed to crawlers.

The job needs three secrets in the repository's settings (Secrets and variables, Actions). Without them it stops with a message and deploys nothing.

| Secret | Where it comes from |
|---|---|
| `VERCEL_TOKEN` | An access token made in Vercel, under Account Settings, Tokens. Limit it to this project. |
| `VERCEL_ORG_ID` | `orgId` in `.vercel/project.json`, the file `vercel link` writes when run in this folder. |
| `VERCEL_PROJECT_ID` | `projectId` in the same file. |

To take production back a step, use Vercel's own rollback: each deploy is kept there.

## Sharing and search

| File | What it gives |
|---|---|
| `src/app/opengraph-image.tsx` | The 1200 by 630 picture a pasted link shows, drawn from the profile when the site is built. |
| `src/app/layout.tsx`, `src/app/page.tsx` | The title, the description, the canonical address, the Open Graph and Twitter tags, and the colour of the browser's bars. |
| `src/app/sitemap.ts` | `/sitemap.xml`, with the one page. |
| `src/app/robots.ts` | `/robots.txt`. The published site is open to crawlers, and a Vercel preview is closed to them. |
| `src/lib/structured-data.ts` | The page described for search engines: a profile page about one person. |

The résumé sheet at `/resume` is marked `noindex`, because it is only the page the PDF is printed from.

## What it depends on

The site starts from the framework, Tailwind CSS, MDX and Zod. It has no component library, no animation library and no icon pack: the effects are its own code in `src/vfx/`, and the icons are drawn paths in `src/content/stack-icons.ts`.

| Package | Why it is here |
|---|---|
| `zod` | Checks the content files when they are loaded. |
| `@next/mdx` and the three MDX packages | For the case-study pages, which are archived for now and meant to come back. |
| `vitest` | Runs the unit tests. |
| `@playwright/test` | Runs the smoke test in a real browser. |
| `@axe-core/playwright` | The accessibility scan inside the smoke test. |

## Decision records

`docs/adr/` has a short record for each engineering decision that a reader of the code would otherwise have to guess at:

1. [One rule decides what is public](docs/adr/0001-one-rule-decides-what-is-public.md)
2. [Every page is built ahead of time](docs/adr/0002-every-page-is-built-ahead-of-time.md)
3. [The share image is drawn when the site is built](docs/adr/0003-the-share-image-is-drawn-at-build-time.md)
4. [One check script, and a smoke test on the built site](docs/adr/0004-one-check-script-and-a-smoke-test-on-the-build.md)
5. [Production is deployed by the pipeline, after the checks](docs/adr/0005-production-is-deployed-by-the-pipeline.md)

The decisions about the content and the design are in `docs/brief.md`, each in its dated section.

## The résumé PDF

The hero's Résumé button downloads `public/resume.pdf`. That file is printed from the `/resume` page, which nothing links to. After changing the résumé's content, print it again:

```bash
pnpm resume:pdf
```

The script builds the site, starts it on a free port, prints `/resume` with headless Chrome and stops the site. It fails if the résumé no longer fits one A4 page. It looks for Chrome in `CHROME_PATH`, then in Playwright's browsers, then in the usual install places. Under WSL a Windows `chrome.exe` works.

## The portrait

The portrait in the hero shows `public/profile.jpg`. That picture is drawn from a photo:

```bash
pnpm portrait                     # from docs/portrait/source.jpg, in the sketch style
pnpm portrait path/to/photo       # from another photo
pnpm portrait --style=chibi       # another style: sketch, anime, chibi or araki
pnpm portrait --style=photo       # the photo itself, cropped like the drawings
pnpm portrait --out=compare.jpg   # write somewhere else, to compare
pnpm portrait --all               # all four, to docs/portrait/<style>.jpg
```

The script (`scripts/portrait.mjs`) has four styles. Three use only the site's palette; `anime` also keeps the photo's skin colours:

- `sketch`, the default, "sketchy and chaotic": a rough sketch. Every line is gone over three times and never in quite the same place, tone is scribbled hatching, the colour misses its outline, and focus lines, brush strokes, scribbles and ink spatter fill the space behind.
- `anime`, "realistic anime": the photo's own colours, smoothed into soft two-tone shading, with thin lines, glossy hair and a soft glowing backdrop.
- `chibi`: the head enlarged and widened, the eyes enlarged, the body shrunk, drawn as a flat sticker with a thick outline, a blush and a white border.
- `araki`: flat colour, solid inked shadows, hatching, one clean outline and a ruled sunburst. `--style=ink` is its old name and still works.

All four are filters run over the one photo. None is drawn by hand, so each keeps the photo's pose and likeness and only changes how it is rendered.

`--style=photo` draws nothing. It writes the photo itself, cropped like the drawings and at their size, with the camera's own data left out of the file. `--all` does not include it.

The site shows whichever style was last written to `public/profile.jpg`: at present the photo itself. The design reference (`docs/design-reference.html`) has a Portrait switch that shows each of the four in the hero, and its Tokens screen shows them side by side. It reads the four files `pnpm portrait --all` writes to `docs/portrait/`, so run that again after changing the script or the photo.

Its numbers were tuned for one studio photo on a blue backdrop; another photo needs its own crop and probably its own thresholds, which are the `look` settings at the top of the script. `look.sketch.seed` gives another drawing of the same photo. The source photo is in `.gitignore` and stays on this computer. Only the cropped copy in `public/profile.jpg` is public.

Any 4:5 picture saved as `public/profile.jpg` works in its place, for example one drawn by hand. While the file is missing, the built site shows the hero's words alone and `pnpm dev` shows a dashed box.

The page asks for the picture as `/profile.jpg?v=<fingerprint>`, and `next.config.ts` works the fingerprint out from the file when the site starts or builds. A redrawn picture is therefore a new address, and no cache serves the old one. After redrawing it, rebuild, or restart `pnpm dev`.

## Credits

The reactions grew from [Sakuga VFX](https://github.com/finktheartist/sakuga-vfx) by Justin Finkelman (finktheartist), which is under the MIT licence.

- `src/vfx/` is the site's own effects library. It began as the core of Sakuga VFX, rewritten in TypeScript with settings for each effect, and has thirteen effects of its own. Its `README.md` says how to use it, and its `LICENSE` is the Sakuga VFX licence.
- `src/reactions/` holds the site's reactions, built on that library. The sound-effect words in `src/reactions/words.ts` are Sakuga VFX's lettering, unchanged.
- `docs/vendor/sakuga-vfx/` holds two Sakuga VFX files, copied unedited with their licence. Only the mockup in `docs/` uses them.

The icons in the Stack carousel are from [Simple Icons](https://simpleicons.org) (CC0). They live in `src/content/stack-icons.ts` and are served as one file, `/stack-icons.svg`.

The typefaces are [Nunito](https://fonts.google.com/specimen/Nunito) and [Inter](https://fonts.google.com/specimen/Inter), both under the SIL Open Font License 1.1. The pages load them through `next/font`. The share image needs files of its own, which are in `assets/fonts/` with the licence texts.

To see every effect and try its settings, run `pnpm dev` and open `/vfx`. That page exists in development only.
