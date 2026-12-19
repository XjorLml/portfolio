# 1. One rule decides what is public

Date: 5 Dec 2026, with the tests added on 11 Dec 2026
Status: in force

## Context

Not everything in `src/content/` is meant to be read on the site. The case studies are drafts while they are archived. Employer work is published with its details generalised. An item can also be marked private.

The same content reaches a reader by several routes: the page, the résumé sheet and its PDF, `/resume.json`, and the structured data for search engines. If each route decided for itself what to show, one of them would sooner or later show a draft.

## Decision

One function decides: `isPublished` in `src/content/index.ts`. An item is public when its status is `published` and its visibility is not `private`.

Nothing outside `src/content/` imports the raw lists of roles, projects or case studies. Every reader goes through the functions in the index (`getRoles`, `getProjects`, `getCurrentRole`, `getCaseStudies`), and those apply the rule.

Two tests hold this in place:

- `src/content/published.test.ts` swaps the real content for made-up items, some of them drafts and some private, each carrying a marker word. It then checks that no marker appears in the lists the pages draw, in `/resume.json` or in the structured data.
- `src/content/content.test.ts` fails if any file outside `src/content/` imports a raw list.

## Consequences

- A new route for the content, such as a feed, is safe as long as it reads through the index. The second test catches one that does not.
- "Private" means "not on the site". The repository is public, so a draft or private item can still be read in the source. What must not be seen at all does not belong in these files.
- A sanitized item is published. Generalising its details is done by hand when it is written. No code checks it.
