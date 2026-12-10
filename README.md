This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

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
pnpm portrait --out=compare.jpg   # write somewhere else, to compare
pnpm portrait --all               # all four, to docs/portrait/<style>.jpg
```

The script (`scripts/portrait.mjs`) has four styles. Three use only the site's palette; `anime` also keeps the photo's skin colours:

- `sketch`, the default, "sketchy and chaotic": a rough sketch. Every line is gone over three times and never in quite the same place, tone is scribbled hatching, the colour misses its outline, and focus lines, brush strokes, scribbles and ink spatter fill the space behind.
- `anime`, "realistic anime": the photo's own colours, smoothed into soft two-tone shading, with thin lines, glossy hair and a soft glowing backdrop.
- `chibi`: the head enlarged and widened, the eyes enlarged, the body shrunk, drawn as a flat sticker with a thick outline, a blush and a white border.
- `araki`: flat colour, solid inked shadows, hatching, one clean outline and a ruled sunburst. `--style=ink` is its old name and still works.

All four are filters run over the one photo. None is drawn by hand, so each keeps the photo's pose and likeness and only changes how it is rendered.

The site shows whichever style was last written to `public/profile.jpg`: at present the sketch. The design reference (`docs/design-reference.html`) has a Portrait switch that shows each of the four in the hero, and its Tokens screen shows them side by side. It reads the four files `pnpm portrait --all` writes to `docs/portrait/`, so run that again after changing the script or the photo.

Its numbers were tuned for one studio photo on a blue backdrop; another photo needs its own crop and probably its own thresholds, which are the `look` settings at the top of the script. `look.sketch.seed` gives another drawing of the same photo. The source photo is in `.gitignore` and stays on this computer.

Any 4:5 picture saved as `public/profile.jpg` works in its place, for example one drawn by hand. While the file is missing, the built site shows the hero's words alone and `pnpm dev` shows a dashed box.

The page asks for the picture as `/profile.jpg?v=<fingerprint>`, and `next.config.ts` works the fingerprint out from the file when the site starts or builds. A redrawn picture is therefore a new address, and no cache serves the old one. After redrawing it, rebuild, or restart `pnpm dev`.

## Credits

The reactions grew from [Sakuga VFX](https://github.com/finktheartist/sakuga-vfx) by Justin Finkelman (finktheartist), which is under the MIT licence.

- `src/vfx/` is the site's own effects library. It began as the core of Sakuga VFX, rewritten in TypeScript with settings for each effect, and has thirteen effects of its own. Its `README.md` says how to use it, and its `LICENSE` is the Sakuga VFX licence.
- `src/reactions/` holds the site's reactions, built on that library. The sound-effect words in `src/reactions/words.ts` are Sakuga VFX's lettering, unchanged.
- `docs/vendor/sakuga-vfx/` holds two Sakuga VFX files, copied unedited with their licence. Only the mockup in `docs/` uses them.

The icons in the Stack carousel are from [Simple Icons](https://simpleicons.org) (CC0). They live in `src/content/stack-icons.ts` and are served as one file, `/stack-icons.svg`.

To see every effect and try its settings, run `pnpm dev` and open `/vfx`. That page exists in development only.
