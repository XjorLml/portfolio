# 3. The share image is drawn when the site is built

Date: 11 Dec 2026
Status: in force

## Context

A link pasted into a chat, a post or a job application shows a card only if the page names a picture, 1200 by 630. The site had none.

There were three ways to get one:

1. Draw a PNG by hand and keep it in `public/`. It would go out of date the first time the headline, the title or the portrait changed.
2. Draw it per request. That needs code running on a server for each visit, which decision 2 rules out.
3. Draw it when the site is built, from the same profile the page reads.

## Decision

The third. `src/app/opengraph-image.tsx` returns an `ImageResponse`, and Next.js renders it to a PNG once, during the build. It shows the name, the headline with its highlight band, the title and location, and the portrait when there is one.

The engine that draws it cannot read the site's stylesheet or the fonts that `next/font` loads. So:

- The two typefaces are kept as files in `assets/fonts/`, as Latin subsets with their licence texts. They are committed and not fetched during the build, so the picture does not depend on a second download whose answer varies with who asks. `assets/fonts/README.md` says where they came from.
- The colours are the light theme's tokens, written out as constants at the top of the file.

## Consequences

- The picture always matches the profile, because it is made from it. It changes when the site is rebuilt.
- The colours are a copy. If the tokens in `globals.css` change, the constants in `opengraph-image.tsx` have to change with them.
- The fonts hold printable ASCII and a few accented letters and marks. A character outside that set draws as an empty box, and the fonts have to be fetched again with it added.
- Sites that show link cards keep their own copy of the picture for a while, so a new one can take days to appear there.
