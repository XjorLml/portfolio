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

## Credits

The reactions grew from [Sakuga VFX](https://github.com/finktheartist/sakuga-vfx) by Justin Finkelman (finktheartist), which is under the MIT licence.

- `src/vfx/` is the site's own effects library. It began as the core of Sakuga VFX, rewritten in TypeScript with settings for each effect, and has thirteen effects of its own. Its `README.md` says how to use it, and its `LICENSE` is the Sakuga VFX licence.
- `src/reactions/` holds the site's reactions, built on that library. The sound-effect words in `src/reactions/words.ts` are Sakuga VFX's lettering, unchanged.
- `docs/vendor/sakuga-vfx/` holds two Sakuga VFX files, copied unedited with their licence. Only the mockup in `docs/` uses them.

The icons in the Stack carousel are from [Simple Icons](https://simpleicons.org) (CC0). They live in `src/content/stack-icons.ts` and are served as one file, `/stack-icons.svg`.

To see every effect and try its settings, run `pnpm dev` and open `/vfx`. That page exists in development only.
