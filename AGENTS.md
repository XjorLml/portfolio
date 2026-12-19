## Gaps before features

Set by the owner on 11 Dec 2026. It applies to the mockup (`docs/design-reference.html`) and to the site (`src/`).

- Before starting any work, read section 34 of `docs/brief.md`. It lists what is lacking and what is parked.
- While any item under "Lacking" there is open, do not build a new feature: no new section, component, control, interaction, page or visual addition.
- If the request is for a new feature, say which items are still open and ask the owner whether to lift the rule for it. Start only on a clear yes.
- Work that closes a lacking item is always allowed. So is fixing what is already there: bugs, wrong facts, accessibility and broken layout.
- An item that waits on the owner (words, links, pictures, a decision) is still open. Ask for it. Do not build something new to stand in for it.
- A new idea goes under "Parked" in that section, with a line on what it is for. It does not start.
- Only the owner strikes off an item or lifts this rule. When an item is finished and checked, mark it done in section 34 with the date.

This section is outside the Next.js blocks below, so `next dev` leaves it alone.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
