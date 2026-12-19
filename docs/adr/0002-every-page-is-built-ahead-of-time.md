# 2. Every page is built ahead of time

Date: 5 Dec 2026
Status: in force

## Context

The site is one page, a résumé sheet and a handful of files. What they say changes only when a content file is edited. No reader signs in, sends a form or sees anything made for them alone.

## Decision

Every route is rendered when the site is built, and none per request.

- The root layout exports `ensureStatic = "navigation"`, so the build fails if a page would need to render per request.
- The build date and the commit in the footer are read once, in `next.config.ts`, and passed in as build-time values. No page reads the clock.
- The reader's one setting, the dark theme, is kept in the browser's `sessionStorage` and applied by a small script in the page's head. The server never needs to know it.
- The share image, the sitemap, `robots.txt` and `/resume.json` are static files too.

## Consequences

- The site can be served from a CDN, and a visit runs no code of ours on a server.
- A change shows only after a rebuild. That includes `SITE_URL`: the address is written into the pages when they are built, so changing it means building again.
- A feature that needs a request, such as a contact form or a view counter, cannot be added without revisiting this. Email stays a plain link.
- A mistake that would make a page dynamic is caught by the build, not found later in production.
