# Review and improve the UI design of my portfolio

You are going to review the UI design of my portfolio site, then improve it with me. The site has one job: show people who hire for full-stack and backend-leaning roles what I can do. It has two readers. A recruiter gives it 30 seconds on a phone and needs to know who I am, what I do and how to reach me. An engineer gives it three minutes and wants to see how I make decisions. Judge every finding by whether it helps one of them.

This is not a redesign. The look is decided: anime-inspired, after Sakuga VFX. I want you to find where the execution falls short of good UI practice inside that look, and fix those places.

Work in this order. Each step ends with me, so don't run ahead.

1. Read the files below and look at the site rendered.
2. Run the eleven checks and give me the report. Change nothing yet.
3. I choose which findings to fix.
4. Fix them, verify, and show me before and after.

## 1. Read first

- `docs/brief.md`: every decision so far. Later amendments win over earlier sections.
- `docs/portfolio-prompt.md`, section 3 (design rules) and section 5 (how the reactions are built).
- `docs/design-reference.html`: the mockup. It is the design as decided, and its Tokens screen lists every value.
- `src/app/globals.css` and `src/components/`: the built site.

The built site is behind the mockup. Sections 12 to 16 of the brief (the Stack carousel, the school seals, the résumé as a PDF download) are in the mockup only. A difference caused by that is not a finding. Review those parts in the mockup and everything else in the built site, and say in each finding which one you looked at.

## 2. Look at it rendered

Judge from rendered pages, not from the CSS alone. Many of these checks can't be settled by reading code: whether a shadow reads as a shadow in dark mode, whether the eye lands on the headline first.

- Both themes. A headless browser follows the system theme, so set the theme explicitly for each capture.
- 360px and 1280px wide, plus just under and just over each breakpoint (34rem, 46rem, 58rem), and once at 1920px.
- Every control at rest, hovered, focused from the keyboard and pressed.
- Once with reduced motion on, and once with JavaScript off.

If you can't render something, say so and mark the finding as read from the code.

## 3. What stays fixed

These were decided on purpose. Don't change them, and don't report them as problems.

- The palette idea: white paper, indigo ink, lavender for shadows and highlights, one pink accent that is never used for text.
- Shadows are hard and flat. No blur and no gradients that fade.
- Nunito extra-bold italic for display, Inter for reading, mono for code only.
- The site opens light on every visit. Dark is the reader's own switch and lasts for that visit.
- Nothing moves until it is pressed. The one exception is the Stack carousel, which drifts and has a pause button.
- Every control works with JavaScript off, and every effect is dropped under reduced motion while the state still changes.
- All text passes WCAG AA in both themes.
- The wording, the content, the four tags and the order of the sections.

If you think one of these causes a real problem for a reader, put it under "Needs my decision" in the report and leave it alone.

## 4. The eleven checks

Each check has a question, then starting points from a first read of the code. The starting points are leads, not conclusions: confirm or dismiss each one from the rendered page, then look past them.

### 1. Affordances and signifiers

Can a reader tell what is pressable, and what it will do, before pressing it?

- The CSS says a solid hard shadow means "press this", and the big cards get a dotted shadow for that reason. The section title cards (`.band-title`), the "Now" stamp and the marked nav link also have a solid shadow and are not buttons. Check whether the rule holds anywhere a reader would notice.
- Five small rounded shapes sit near each other: pills (links), chips (stack items), tags, the `.kind` label and the stamp. Only pills are pressable. Can they be told apart at rest, on a phone, where there is no hover?
- Pills that jump down the page, pills that leave the site and pills that do something (Copy address) look alike apart from a text arrow.
- Text links are underlined in pale lavender (`--soft`). Is the underline visible enough in both themes to say "link"?
- The round arrow on a path line plays a reaction. Does anything say so?
- The Stack carousel: is it clear that it scrolls, and that it can be paused?

### 2. Visual hierarchy

On each screenful, is there one clear first thing, and is it the right one?

- On a phone the headline is 2.25rem and the section title cards are 2.125rem on an inverted band with a shadow. The section titles may be louder than the headline.
- Count the heavy things per screen: thick outlines, dotted shadows, speed lines, title cards, stamps. If everything is emphasised, nothing is.
- "Email me" should be the only primary action. Check nothing competes with it.
- Inside a project card, follow the eye: title, summary, path line, description, links. The links are what a reader acts on. Are they buried?
- Do a squint test and a greyscale test on the hero and on one project card.

### 3. Grids, layout and spacing

Do things line up, and does space show what belongs together?

- There is no spacing scale. The CSS uses 0.35, 0.4, 0.45, 0.55, 0.65, 0.7, 0.8, 0.9, 1.1, 1.15rem and more. Propose a short scale as tokens, and move values onto it only where the result looks the same or better.
- The two-column layouts use different splits: hero 1.08/0.92, project 1.12/0.88, experience 9.75rem plus 46rem. At 1280px, do the column edges line up down the page, or does each section start its own grid?
- Related things should sit closer together than unrelated things. Check the gaps inside cards against the gaps between cards and between sections.
- At 360px, compare `document.documentElement.scrollWidth` with the viewport width. A screenshot can hide sideways overflow.

### 4. Typography and font sizing

Is there one type scale, and is every size readable where it is used?

- There are six type tokens, and about nine more sizes in use outside them (0.75, 0.78, 0.8125, 0.9375, 1.0625, 1.1875, 1.3125, 1.5, 1.75rem). Decide the scale and fold the strays into it.
- The smallest text is 0.75 to 0.8125rem. Is it readable on a phone, in both themes?
- Extra-bold italic is used for the headline, titles, buttons, tags, stamps, my name and the email address. Check whether it still signals importance when it is used that often.
- Line length in the reading columns (45 to 75 characters is the comfortable range), line height, and the body weight of 500 against 400 in the About text.
- Whether the page shifts when the web fonts arrive.

### 5. Colour

Does every colour have one meaning, and does every pair pass?

- Measure the contrast of every text and background pair in both themes, including text on `--pri`, `--accent`, `--soft` and `--chip`. Give the ratios. Text needs 4.5:1. Control outlines and the focus ring need 3:1 against what is behind them.
- Pills, the theme button and the thin cards are outlined in `--line`, which is very pale on white. Check whether a control's edge can be seen.
- What does pink mean? It is on the Security tag, the path arrow and the reaction wedges. Say whether that is one meaning or three.
- Nothing should be told by colour alone. The tags carry their word. Check the marked nav link and any other state.

### 6. Dark mode

Was dark designed, or only inverted?

- Cards (`#1b1938`) on the page (`#14122b`): is the step visible?
- In dark the hard shadow (`--soft`) is lighter than the page. Does it still read as a shadow, or as a glow?
- `--pri` is the same in both themes. Check it against the dark page.
- The light islands in a dark page: the school seal tiles. Do they glare?
- The dotted shadow, the speed lines, the headline's highlight band and the colours of the drawn reactions: do they all follow the theme?
- The theme button's icon and label are the same in both themes. Should it say which theme you'd get?
- With dark chosen for the visit, is there a flash of light on reload?

### 7. Shadows

Do shadows mean something, the same way everywhere?

- Offsets in use: 6/7px, 4/5px, 3/4px, 3/3px, plus the dotted 8/9px. Does a larger shadow always mean a more important or more pressable thing? Could there be fewer sizes?
- When a control is pressed, does it move into its shadow?
- Are any shadows cut off by `overflow` (the `main` element clips sideways, and the carousel scrolls)?

### 8. Feedback and states

Does every control answer every action?

- Build a table: every interactive element, against rest, hover, keyboard focus, pressed, current or selected, unavailable, and success or failure where it applies. Fill it in from the rendered page. Every empty cell that should not be empty is a finding. Put the table in the report.
- From the CSS: `.sk-btn` and `.cut-btn` have no hover rule, and a pill's hover is only a border colour change.
- A phone has no hover, so the pressed state has to do the work there.
- Copy address says "Copied" or "Couldn't copy" for two seconds. Does the button keep its width? Is two seconds enough?
- The tag filter: what does a reader see when a role has no entries for the chosen tag?
- Does the résumé download give any sign that it started?
- Before the scripts load, and with JavaScript off, does each control still show focus and pressed states?

### 9. Icons and buttons

Are targets big enough, and do icons belong to one family?

- Pills and the theme button are 36px high, and the nav pills sit 4px apart on a phone. 44px is comfortable for a thumb. 24px with spacing is the floor.
- The icons are a mix: text arrows (↗ ↓ ↑), hand-drawn SVGs, Simple Icons and lettered tiles. Check stroke weight, size and optical alignment across them. Text arrows change shape with the font and the platform.
- Icon-only buttons need an accessible name. Check whether a sighted reader can tell what the theme button does.
- There are four levels of button: primary, plain, pill and icon. Is each used for the same kind of action everywhere? Does every label say what will happen?

### 10. Micro-interactions

Does each one tell the reader something?

- List every reaction and transition: what starts it, how long it runs and what it tells the reader. Flag any that is decoration only, any that delays the action it decorates, and any that would annoy on the tenth press, such as the nav.
- "Email me" plays the full impact and then the mail app opens. Is the effect seen, or cut off?
- Under reduced motion, does every state still change?
- A smooth scroll from the top to Contact: how long does it take?
- Look for the opposite problem too: a state change that is too abrupt to notice, such as the filter swapping the list.

### 11. Overlays

Does anything that sits on top of the page behave?

The site has few overlays today: the sticky header, the skip link, the canvas that draws the reactions, and the decorative layers behind cards. A command palette is planned (brief, section 2).

- The header over the page. After a jump, does each heading land clear of it at every width? On a phone the header slides partly out (`top: -3.4rem`). When tabbing back up the page, is a focused control ever hidden under the header?
- The reaction canvas must never block a press, and must not make the page scroll sideways.
- The z-index values are ad hoc: 30, 10, 0, -1, -2. Propose named layers as tokens.
- The decorative layers depend on negative z-index inside an isolated `main`. Check that none slips behind the page or over text in either theme.
- Write down the pattern any future overlay should follow (the command palette, or a tooltip if you propose one): the native `dialog` or popover element, focus moves in and comes back, Escape closes, the page behind is inert, the scrim is a flat colour with no blur, and it works at 360px in both themes. Propose it. Don't build it.

## 5. The report

Start with the five changes that would help the two readers most, across all areas, in order.

Then one section per check, in the order above:

- One or two lines on what already works, so it is left alone.
- The findings. Each has:
  - Where: the file and line, or the screen and element.
  - What a reader experiences. Not the rule it breaks.
  - The fix, with exact values and token names.
  - Size: small, medium or large.
  - Seen in the rendered page, or read from the code.

End with "Needs my decision": anything that conflicts with section 3 or with the brief.

Every finding needs a location. If a check finds nothing wrong, say so. Don't fill an area with weak findings to make the report look even.

## 6. When I've chosen

- Change the mockup first, then the site in `src/`, so they stay in step. Change tokens in preference to single rules.
- Add a dated section to `docs/brief.md` in the style of the others: what I asked for, what changed, what is still mine to decide.
- For each fix, capture before and after in both themes at 360px and 1280px.
- Run the linter and the build, and tell me plainly what passed and what didn't.
- If a fix turns out to need a new decision, stop and ask.
