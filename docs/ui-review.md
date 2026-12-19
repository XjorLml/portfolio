# UI review · 8 Dec 2026

The report asked for by `docs/ui-review-prompt.md`, step 2. Nothing in the site or the mockup has been changed.

> Fixed later the same day. `docs/brief.md`, section 18, says what changed, and `docs/ui-review-captures/index.html` shows before and after. The line numbers below are from before the fixes.

**What was looked at.** The site in `src/`, as a production build, in headless Chrome: both themes at 360px and 1280px; 320px; just under and over each breakpoint (543/545, 735/737, 927/929); 1920px; every control at rest, on hover and on keyboard focus; the filter, the copy button, a nav jump; reduced motion; JavaScript off; `/resume` and the 404. The mockup (`docs/design-reference.html`) for the parts the site does not have yet: the Stack carousel, the school seals and the download button. Findings from the mockup are marked **mockup**.

Each finding ends with its size (S, M, L) and whether it was **seen** rendered or **read** from the code. Line numbers are for the working tree as it is today. `globals.css` means `src/app/globals.css`.

---

## The five changes that would help most

1. **The headline never grows on wide screens (T1).** It is 36px at every width from 360 to 1920, and section titles are 34px. The tokens say 54px and 40px from 46rem up. On a desktop the "Current role" card, with its thick outline and speed lines, outweighs the sentence that says who you are.
2. **The filter tabs are wider than a phone (G2).** The box is 324px. At 360px it sticks 4px out of the column; at 320px "Security" is cut off by the edge of the screen.
3. **The page does not say clearly what can be pressed (A1, A2, B1).** The solid shadow means "press this", but the "Now" stamp, the section titles and the résumé sheet wear it too. The real quiet controls (pills, the theme button) are marked only by an outline at 1.37:1. The three biggest controls do nothing on hover.
4. **Keyboard focus can sit hidden under the sticky header (O1).** Scroll, press Tab, and the focused link can be fully behind the header. Measured: a pill at 20–56px under a 63px header.
5. **The header breaks between 544px and about 593px (G1).** The theme button drops to a row of its own and the whole 111px header sticks to the top.

---

## 1. Affordances and signifiers

**Works.** Text links are underlined and pills are not. The copy button says what it will do. Dotted shadow for cards and solid for buttons is the right idea. Everything pressable has a pointer cursor and a visible focus ring.

**A1. The solid shadow is on four things that cannot be pressed.**
- Where: `.stamp` (`globals.css:286–307`: "Now" twice, "404"), `.band-title::before` (`:671–680`), `.sheet` (`:1114–1123`). `.pill[aria-current]` (`:246–248`) uses it to mean "you are here".
- Reader: "Now" and the Résumé button are built the same way (card fill, ink outline, lavender shadow). People press the stamp.
- Fix: one rule. Solid shadow: pressable. Dotted screentone: printed, not pressable. None: quiet. Stamps and section titles take the screentone already used by `.card.major::before` (`:360–371`), from a shared `--tone` background token. The current nav pill keeps its ink outline and drops the shadow; add `background: var(--chip)` so it still stands out.
- M · seen

**A2. Pills and the theme button are marked only by a faint outline.**
- Where: `.pill` `globals.css:230`, `.icon-btn` `:269`. `--line` on white is 1.37:1; in dark 1.49–1.61:1.
- Reader: on a white card, "Full experience", "Copy address" and "LinkedIn" read as labels, not buttons, especially on a phone in daylight.
- Fix: a new token for control outlines, `--edge: light-dark(#8581bd, #716cb8)` (3.58:1 on white, 3.94:1 on the dark page, 3.65:1 on the dark card). Use it for `.pill` and `.icon-btn` borders. `--line` stays for dividers and card edges.
- S · seen

**A3. The path-line button looks like a dropdown.**
- Where: `src/components/path-line.tsx:33–43`, `.cut-btn` `globals.css:855–875`.
- Reader: a round button with a ▼ between two phrases suggests "open for more". It plays an animation instead. It is also the only control inside each project card.
- Fix: see "Needs my decision" 4.
- S · seen

**A4. No project has a link in the published build.** Content, so it is under "Needs my decision" 2.

## 2. Visual hierarchy

**Works.** Inside a project card the order is clear: kind and date, name (28px), one-line summary (18px semibold), then detail. One primary button on the page. The email address is the strongest thing in Contact.

**H1.** The headline. See T1.

**H2. On a phone, section titles outweigh the headline.**
- Where: `--text-display: 2.25rem` and `--text-page: 2.125rem`, `globals.css:50–51`.
- Reader: 36px plain words against 34px white-on-ink slabs with a shadow. "Projects" reads louder than the headline.
- Fix: `--text-page: 1.875rem` below 46rem (30px; a 1.2 step under the headline).
- S · seen

**H3. "Education" and the degrees under it are the same size.**
- Where: `.sec-title` `globals.css:381–384` and `.release-title` `:593–597`, both `--text-title` (22px).
- Reader: the group heading and its two items look like three peers; only the rule under "Education" separates them.
- Fix: `.card.pre .release-title { font-size: var(--text-lead); }` (18px).
- S · seen

## 3. Grids, layout and spacing

**Works.** One 66rem column. Every section starts on the same left edge (104.5px at 1280). No sideways scroll at any width tested, apart from G2. 1920px is fine: the column centres and nothing stretches. Line lengths are good: 47 characters in the lede, 54–67 in project descriptions, 25–33 on a phone.

**G1. The header breaks just above 34rem.**
- Where: `globals.css:1284–1302`. The nav goes inline at 34rem, but name + nav + theme button need 539px of column, which is a 579px window (594px with a desktop scrollbar).
- Reader: from 544px to about 593px the theme button sits alone on a second row, and the full 111px header stays stuck over the page (seen at 545px).
- Fix: move the header rules (`.site-header`, `.nav`, `.nav rx-link`, `.nav .pill`) out of the 34rem block into `@media (min-width: 38rem)`.
- S · seen

**G2. The filter tabs overflow on phones.**
- Where: `.tabs` `globals.css:887–904`; the mockup's `sakuga-tabs` is the same width (`docs/design-reference.html:444`).
- Reader: at 360px the box runs 20→344 in a 20→340 column; at 320px the last tab is clipped.
- Fix: below 34rem, `.tabs { display: flex; max-width: 100%; }` and `.tabs [role="tab"] { flex: 1 1 auto; min-width: 0; padding-inline: 4px; }`, so the tabs share the row whatever its width.
- M · seen

**G3. Three sections split their columns three ways.**
- Where: hero `1.08fr/0.92fr` (`:1385`), project `1.12fr/0.88fr` (`:1365`), Stack and Contact `1.25fr/1fr` (`:1391`).
- Reader: scrolling at 1280, the inner edge sits at 649px, then 695px, then 678px. Nothing lines up down the page.
- Fix: one token, `--split: minmax(0, 1.12fr) minmax(0, 0.88fr)`, used by all three.
- S · seen

**G4. Project cards go two-column too early.**
- Where: `.project` `globals.css:1364–1376`, inside the 46rem block.
- Reader: at 737px the columns are 378px and 297px; the description runs at about 37 characters a line.
- Fix: move the `.project`, `.p-main`/`.p-side` and `.p-side` rules to the 58rem block.
- S · seen

**G5. Cards hold their text at different insets, and there is no spacing scale.**
- Where: 36 different rem values across margin, padding and gap. Card padding: `.release` 1.15rem (`:569`), `.p-main` 1.25/1.15/1.35rem (`:728`), `.contact-card` 1.15rem (`:1057`), `.kv > div` 0.7/1rem (`:1040`).
- Reader: Stack and Contact sit side by side with text 16px and 18px from their edges.
- Fix, small: one `--inset: 1.15rem` (`1.5rem` from 46rem) for every card. Fix, large: a scale (`0.25, 0.5, 0.75, 1, 1.5, 2, 3.5rem`) and move every value onto it.
- S for the inset, L for the scale · seen (insets), read (count)

**G6. Mockup: the two hero buttons stack unevenly on a phone.**
- Where: `.actions` in `docs/design-reference.html`; "Email me" is 144px, the download button 159px, the gap 20px.
- Reader: 323px does not fit 320px, so they stack, left-aligned, at two widths.
- Fix: `.actions { gap: 1.1rem 0.75rem; }` (315px, fits on one row).
- S · seen · mockup

## 4. Typography and font sizing

**Works.** Two families plus mono, used as decided. Reading line-heights of 1.5–1.6. The résumé sheet's smallest text is 12px.

**T1. The wide-screen sizes never apply.**
- Where: `globals.css:1334–1337` sets them inside `@layer components`; the tokens at `:50–51` are outside any layer, and unlayered rules win. The mockup has the same result for another reason: `docs/design-reference.html:606–607` sets them on `.site` inside `.site`'s own container query, which cannot style the container.
- Reader: see the first of the five.
- Fix: site: move that `:root` rule out of the layer, next to the tokens. Mockup: set the two tokens on `.view` instead of `.site`. I forced 54px in the browser to check: three lines, exactly filling the 544px column.
- S · seen. Also under "Needs my decision" 1.

**T2. Thirteen sizes are in use, and the real body size is not a token.**
- Where: rendered sizes 36, 34, 28, 22, 21, 19, 18, 16, 15, 14, 13, 12.5, 10.6px. 15px (`0.9375rem`) is the most used, 59 runs of text (`:605, :618, :634, :785, :793, :1053`); `--text-body` is used by 7.
- Reader: near-miss sizes side by side: the name at 21px beside 22px titles, buttons at 19px beside 18px text.
- Fix: add `--text-list: 0.9375rem` and `--text-meta: 0.8125rem`. Fold 21→22 (`.brand :475`, `.path.stack .to :846`), 24→22 (`.path .to :827`), 19→18 (`.sk-btn :203`, `.contact-mail :1066`), 12.5→13 (`.tag :318`). Nine sizes remain.
- M · seen

**T3. The smallest text is 10.6px, and one piece of it is a link.**
- Where: `code` at `0.8125em` (`globals.css:157`) inside the 13px footer (`:508`): the commit hash and `/resume.json`.
- Fix: `.site-footer code { font-size: 1em; }`.
- S · seen

**T4. The selected tab changes width.**
- Where: `font-weight: 800` on the selected tab, `globals.css:913`.
- Reader: each choice nudges the other tabs 1–2px (the box measured 399–401px).
- Fix: reserve the bold width: a `data-label` on each tab and `[role="tab"]::after { content: attr(data-label); display: block; height: 0; visibility: hidden; font-weight: 800; }`.
- S · seen

**T5. The tabs are sized in px.** `globals.css:898–901`, `:1309–1310`. They ignore a reader's larger text setting; the rest of the site is in rem. Fix: `0.875rem` and `0.9375rem`. S · read

## 5. Colour

**Works.** Every text pair passes AA in both themes. Lowest: footer code on its chip 4.85:1 (light); "Email me" label 5.64:1; Security tag 5.74:1; muted text 5.34:1 light, 6.92:1 dark. Pink is never text. The focus ring is 5.92:1 light, 8.28:1 dark.

**C1.** Control outlines at 1.37:1. See A2.

**C2. Link underlines are faint.**
- Where: `a { text-decoration: underline 2px var(--soft); }` `globals.css:135`. 1.92:1 on white.
- Reader: in the footer the underline is the only sign that "Back to top" and "Sakuga VFX" are links, and it barely shows.
- Fix: `var(--violet)` at rest; on hover `text-decoration-thickness: 3px`.
- S · seen

**C3. Pink means two things.** See "Needs my decision" 5.

## 6. Dark mode

**Works.** No flash on load. The switch lasts the visit. The résumé sheet stays light. The seals hold on their white tile (mockup). Cards (1.08:1 against the page) are still read by their outline. The lighter-than-page shadow reads as a printed offset; it is the look, so it stays.

**D1. The theme button does not say which theme is on.**
- Where: `src/components/theme-toggle.tsx:38–44`. One icon for both themes, no `aria-pressed`, label "Switch between light and dark theme".
- Fix: `aria-pressed` true in dark with the label "Dark theme", and two drawn icons swapped in CSS by `[data-theme]`.
- S · seen

**D2. Reading text looks heavy in dark.**
- Where: `body` weight 500, `globals.css:118`.
- Reader: light text on a dark ground spreads; the Experience lists look close to bold.
- Fix: `:root[data-theme="dark"] body { font-weight: 400; }`.
- S · seen

**D3. Section titles become the brightest things on the page.** See "Needs my decision" 6.

## 7. Shadows

**Works.** No blur anywhere. One colour. Two tokens.

**S1. Five offsets, not all at the same angle.**
- Where: 6/7 (`--shadow`), 4/5 (`--shadow-sm`), 3/4 (`:305`, `:1271`), 3/3 (`:247`), dotted 8/9 (`:365`).
- Fix: add `--shadow-xs: 3px 4px 0 var(--soft)` and use it for all three literals.
- S · read

**S2.** Which things cast one. See A1.

## 8. Feedback and states

**Works.** State changes at once and the effect follows. Copy: the label changes for 2s, a screen reader hears it, and the button keeps its width (124px for all three labels). The path line strikes and highlights with reduced motion on. Under reduced motion nothing is drawn (0 canvases) and every state still changes. With JavaScript off the theme button, filter, copy and play buttons are gone and the whole log is there. A nav jump of 2,100px takes about 750ms.

| Control | Rest | Hover | Keyboard focus | Pressed | Current / selected | Success / failure |
|---|---|---|---|---|---|---|
| Nav pill | faint outline | outline turns ink | violet ring | squash, three wedges | ink outline + 3/3 shadow; **wrong at page end (B4)** | n/a |
| Other pills | faint outline | outline turns ink | violet ring | squash, wedges | n/a | n/a |
| Email me | lilac, solid shadow | **none** | violet ring | squash, inverted frame, burst, ドン | n/a | n/a |
| Résumé / Save as PDF | white, solid shadow | **none** | violet ring | squash, wedges | n/a | n/a |
| Theme button | faint outline | outline turns ink | violet ring | squash, wedges, glint | **not shown (D1)** | theme flips at once |
| Path button | pink arrow, solid shadow | **none** | violet ring | squash, slash, burst, word | n/a | line struck and highlighted 1.6s |
| Filter tab | flat | **none** | violet ring, **square (B5)** | none of its own | raised 5px, bold, slide | count line updates, announced |
| Copy address | faint outline | outline turns ink | violet ring | squash | n/a | "Copied" / "Couldn't copy" 2s, announced |
| Text link | lavender underline | underline turns violet | violet ring | **none** | n/a | n/a |
| Name (brand) | no underline | **none** | violet ring | **none** | n/a | n/a |
| Carousel buttons (mockup) | faint outline | outline turns ink | violet ring | squash, wedges | pause: label and pressed both change (B6) | disabled at 38% opacity |

**B1. The three biggest controls do nothing on hover.**
- Where: `.sk-btn` `globals.css:193–209`, `.cut-btn` `:855–866`, `.tabs [role="tab"]` `:896–904`. Computed styles at rest and on hover are identical.
- Fix: a change of state, not a movement. `@media (hover: hover)`: `.sk-btn:hover { box-shadow: 6px 7px 0 var(--violet); }`, `.cut-btn:hover { box-shadow: 4px 5px 0 var(--violet); }`, `.tabs [role="tab"]:not([aria-selected="true"]):hover { background: var(--chip); }`.
- S · seen

**B2. No control has a pressed style of its own.**
- Where: no `:active` rule in `globals.css`.
- Reader: with reduced motion, or before the effects load, a press shows nothing until the action finishes.
- Fix: `.sk-btn:active, .cut-btn:active, .pill:active, .icon-btn:active { background: var(--chip); }`; `.sk-btn.primary:active { background: var(--soft); }`.
- S · read

**B3. Any filter makes Education vanish.**
- Where: `globals.css:1010`.
- Reader: choose "Fixed" and the log shrinks from 1,909px to 292px, Education is gone, and the count line only says "1 tagged Fixed".
- Fix: delete that selector. Education is not part of the log, so it stays.
- S · seen

**B4. At the end of the page the nav marks the wrong section.**
- Where: `src/components/header-bar.tsx:34–41`: at the end, the last nav section is marked.
- Reader: reading Stack or Contact, the lit pill says "Experience".
- Fix: mark a section only while its bottom is still below the line; otherwise mark nothing.
- S · seen

**B5. The focus ring on a tab is a square around a rounded tab**, and it crosses the neighbouring tab. Where: `globals.css:896`. Fix: `.tabs [role="tab"]:focus-visible { outline-offset: -5px; border-radius: 9px; }`. S · seen

**B6. Mockup: the pause button says its state twice.** `docs/design-reference.html:1735` changes the label to "Play the carousel" and sets `aria-pressed="true"`; a screen reader says "Play the carousel, pressed". Fix: keep the changing label and remove `aria-pressed`. S · seen · mockup

## 9. Icons and buttons

**Works.** Icons are drawn inline and take the text colour. The path button is 44px, the big buttons 55px tall.

**I1. One of the three arrows comes from a different font.**
- Where: `↗` in `projects.tsx:43` and `stack-contact.tsx:35, 40`; `↓` in `hero.tsx:83`; `↑` in `site-footer.tsx:25`.
- Reader: Inter's latin subset has ↓ and ↑ but not ↗, so ↗ is drawn by whatever the device has (Segoe UI Symbol here): smaller, lighter and different on every system.
- Fix: one drawn arrow (20px viewBox, stroke 2.4, `currentColor`), turned for each use; the mockup's download icon is already drawn this way.
- S · seen

**I2. Small targets on a phone.**
- Where: pills and the theme button 36px (`globals.css:228`, `:266–267`); tabs 37px; nav pills 4px apart (`:486`); footer links 16px tall.
- Fix: under `@media (pointer: coarse)`, `min-height: 2.75rem` for `.pill`, and 2.75rem square for `.icon-btn`; `.nav { gap: 0.5rem; }`; `.site-footer a { display: inline-block; padding-block: 0.5rem; }`.
- S · seen

**I3. Corner radii and outline weights outside the tokens.**
- Where: radii 15 (`--r-control`), 18 (`--r-card`), 12 (`.stamp`, `.tabs`, `.scope`, `.todo`, `.step`), 6, 13, and 14 in the mockup's seal and icon tiles. Outlines 3 (`--bw`), 1.5 (`--hair`), 2 (`:316`, `:252`, `:374`), 2.4 (`:304`, `:899`, `:1268`).
- Reader: the tabs box and the buttons are the same kind of control with different corners.
- Fix: `.tabs` and `.stamp` take `--r-control`; add `--r-chip: 12px` for the rest; one `--bw-sm: 2px` for both 2 and 2.4.
- S · read

**I4. Icon strokes differ:** 2.2 (theme), 2.6 (path arrow, pause), 2.4 (chevrons, mockup). Fix: 2.4 for all. S · read

## 10. Micro-interactions

**The catalogue.**

| Trigger | What happens | How long |
|---|---|---|
| Hold any wrapped control | it squashes (to 0.72; Email me to 0.5) and springs back | while held |
| Press a pill, Résumé, the theme button | three wedges; the theme button adds a glint | 0.5s, 0.7s |
| Press Email me | marks on press; then an inverted frame (190ms), burst, shards, four puffs, ドン, and at 200ms two smoke rings | about 1.5s |
| Press a path button | wedges and a slash; at 170ms a burst, puffs, glint and a word | about 1.2s; state 1.6s |
| Copy succeeds | pop, wedges, glint, カチッ | 0.95s; label 2s |
| Choose a tab | the tab rises (0.18s), the raised tab slides on springs and lands with wedges, puffs, speed lines | about 0.7s |
| Press a nav link | smooth scroll; the pressed pill stays marked until it settles | about 0.75s |
| Carousel (mockup) | drifts at 28px/s; stops on hover, focus or pause | continuous |

**Works.** Everything starts from a press, none of it blocks the next press, and it all drops out under reduced motion. Durations are fine; nothing to change there.

**M1. The copy reaction lands on the address.**
- Where: `src/reactions/elements.ts:222–232`. The wedges and glint go at the button's top-right corner.
- Reader: when the button wraps under the address (phones, and windows up to about 1150px) they cover part of the address for half a second. At 1280 カチッ runs across the card's right edge.
- Fix: when the button is below the address, anchor the wedges and glint at the button's right middle, and keep the word inside the card (`Math.min` against the card's right edge).
- S · seen at 1000px and 1280px

**M2.** No response to hover. See B1.

## 11. Overlays

**Works.** There are none in the usual sense: no modal, tooltip or toast. The effects canvas never takes a press. The skip link sits above the header. Printed decoration stays behind its card. After a jump the title lands clear of the header (53px below it at 1280, 60px on a phone).

**O1. Focus can hide under the sticky header.**
- Where: no `scroll-padding-top` on `html` (`globals.css:97`). `scroll-margin-top: 3.75rem` (`:655`) is 60px against a 63px header.
- Fix: a token, `--header-h: 4.25rem`; `html { scroll-padding-top: var(--header-h); }`; delete `:653–656`.
- S · seen

**O2. The phone header depends on a magic number.**
- Where: `top: -3.4rem`, `globals.css:459`.
- Reader: fine today (three pills fit one row at 320px). If the nav ever wraps to two rows, the stuck part will be the wrong height.
- Fix: make the nav row itself sticky at `top: 0` and let the name row scroll away, so no height is assumed.
- M · read

**O3. Layers have no scale.**
- Where: skip link 30 (`:172`), header 10 (`:460`), decoration 0/-1/-2, effects canvas 2147483000 (`src/vfx/engine.ts:186`).
- Fix: `--z-header: 10; --z-overlay: 20; --z-skip: 30; --z-fx: 40`, and pass `zIndex: 40` at `src/reactions/elements.ts:267`.
- S · read

**O4. The focused skip link sits on the name**, whose letters show beside it. Where: `globals.css:168–173`. Fix: `.skip-link:focus { box-shadow: 0 0 0 0.5rem var(--paper); }` (a hard edge, no blur). S · seen

**A pattern for when one is needed (not built).** A tooltip or toast is a card: `--card` fill, `--bw` ink outline, `--r-control`, the dotted screentone (not the solid shadow, which means "press"), text at `--text-small`, at most 20rem wide. It sits at `--z-overlay`, above the header and below the skip link. It appears at once, with no fade. Escape, a press outside or loss of focus closes it. A toast is `role="status"`. It never carries something the page does not also say.

---

## Needs my decision

1. **The headline size (T1).** The written tokens say 54px and 40px on wide screens, but the mockup has the same fault, so 36px is all you have ever seen and approved. Fixing it changes the hero.
2. **Project links (A4).** The published build shows no link on any project: `.p-links` renders nothing, Duewise and Inventory PWA show no Links block at all, and SRRV explains why. An engineer has no way from a project to its code. This is content: add the URLs, or a `linksNote` for the two personal projects.
3. **The nav and Contact.** Nothing links to Stack or Contact; `#contact` is ready for a jump that no link makes. Adding a "Contact" pill would also settle B4. It changes the nav.
4. **The path button's meaning (A3).** Options: a play triangle (the carousel's) in place of ▼; or keep the arrow and add a short visible hint on the first card. Either changes the look or the wording.
5. **What pink means (C3).** It fills the Security tag and the path buttons' arrows, and it colours the effects. If pink should mean one thing, the arrow could take `--pri`, the colour of the other "act" control.
6. **Section titles in dark (D3).** They flip to white slabs and outshine the headline. Option: in dark, `--pri` fill with `--on-pri` words (5.64:1).
7. **The footer credit.** `src/components/site-footer.tsx:21` says "Reactions: Sakuga VFX, MIT". The site now runs its own library, derived from Sakuga VFX. The wording is yours.
8. **Site or mockup.** The site still lacks the carousel, the seals and the download button, and still has the Résumé pill and `/resume`. The prompt says to fix the mockup first, then the site. For findings that touch those parts (G6, B6, I3), say whether I fix the mockup only, or build the missing parts into the site as well.
