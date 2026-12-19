# 4. One check script, and a smoke test on the built site

Date: 11 Dec 2026
Status: in force

## Context

The site had a linter and a type-checker and no tests. The ways it can go wrong are few and known: a draft gets published, a content file breaks a rule its schema cannot express, a page stops fitting a phone, a control loses its name or its contrast, or the tags for sharing and search go missing.

## Decision

Two commands, and CI runs both on every push.

`pnpm check` runs the linter, the type-checker, the unit tests and a production build, in that order, and stops at the first failure.

- The unit tests run in Node with Vitest. They cover the content and the functions that turn it into text. There are no component tests: the components are thin views of the content, and the browser test sees them as a reader does.

`pnpm test:e2e` is the smoke test, with Playwright.

- It runs against the production build served by `next start`, never the dev server. The dev server shows reminders and a workbench page that the published site does not have, so only the build is what a reader gets.
- It opens every page at a desktop and a phone size. A page fails on any error the browser reports, on sideways scroll, or on a WCAG 2.2 A or AA finding from the axe scan.
- The scan runs in both themes. The dark theme is set the way a reload would find it, before the page loads, so nothing is scanned halfway through a transition.

## Consequences

- On its first run the scan found three real faults, which were fixed the same day: the spoken names of the project deck's two buttons did not contain the words on them, the résumé sheet showed light text on white in the dark theme, and the addresses on the sheet were too small to press.
- The smoke test needs a build first, and CI downloads a browser on every run.
- Only Chromium is run. Firefox and Safari are not tested, the reactions are not watched in motion, and no screen reader is used. A pass does not cover those.
