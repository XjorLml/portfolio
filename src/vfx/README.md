# VFX

A library of anime-style effects for ordinary controls: bursts, smoke, speed lines, glints and sound-effect words. Each effect is drawn on a canvas over the page, takes typed settings, and leaves by shrinking or thinning.

It has no dependencies and does not use React or Next.js, so this folder can be copied into any TypeScript project.

To see every effect and try its settings, run the site locally and open `/vfx`. That page exists in development only.

## Start

```ts
import { createVfx } from "@/vfx";

const vfx = createVfx();

button.addEventListener("click", () => {
  vfx.play("burst", button, { radius: 80, spikes: 20 });
});
```

One `createVfx()` is enough for a page. It adds one canvas over the page the first time an effect plays. `vfx.destroy()` removes it.

## The effects

| Group | Name | What it is |
|---|---|---|
| Impact | `burst` | A spiky star with needles behind it. It can fill out, thin to spokes or shrink. |
| | `shockwave` | Rings that spread from a point. |
| | `tone` | A disc of screentone dots. |
| | `focus` | Focus lines that shoot in toward a point. |
| | `cross` | A hit mark with pointed arms. |
| | `rays` | Short strokes that fly out in a circle. |
| Particles | `shards` | Chips of crystal, tumbling and falling. |
| | `confetti` | Paper pieces that flip and drift. |
| | `scatter` | Small stars, hearts, diamonds or dots. |
| | `drops` | Teardrops thrown from a point. |
| | `splash` | A splash crown with drops. |
| | `bubbles` | Bubbles that rise and pop. |
| Smoke | `puff` | A puff of smoke. |
| | `smokeRing` | A smoke ring that drifts off. |
| | `dust` | A trail of small puffs. |
| Lines | `ticks` | Accent wedges that fly off a corner. |
| | `lines` | Speed lines. |
| | `slash` | A crescent cut. |
| | `wobble` | The arcs beside something that just stopped. |
| | `bolt` | A lightning bolt. |
| | `swirl` | A spiral. |
| | `scribble` | A hand-drawn wavy underline. |
| Glints | `glint` | A four-pointed sparkle. |
| | `twinkle` | Several glints, one after another. |
| Symbols | `word` | A sound-effect word in any text and any font. |
| | `anger` | The manga anger mark. |

Each effect's settings, with their defaults and ranges, are in `effects/`. Your editor completes them as you type, and `vfx.effects` lists them at run time.

## Settings every effect takes

| Setting | What it does |
|---|---|
| `scale` | Size, around the point it was played at. |
| `rotate` | A turn around that point, in radians. |
| `rate` | Playback rate. 0.5 is slow motion. |
| `delay` | Milliseconds to wait before it starts. |
| `opacity` | 0 to 1. |
| `weight` | Line weight. |
| `colors` | Colours for this play only, such as `{ accent: "#ffb300" }`. |
| `seed` | The same seed plays the same way every time. |
| `layer` | Another canvas to draw on. See "Behind a control". |

## Where an effect plays

The second argument is a point on the page, an element (its centre), or a spot on an element:

```ts
vfx.play("glint", { x: event.pageX, y: event.pageY });
vfx.play("glint", button);
vfx.play("glint", { el: button, ax: 1, ay: 0, dx: -4 }); // top right corner, 4px in
```

## Colours

Effects are drawn on a canvas, so their colours are set in script. A palette has six: `fill`, `shade`, `line`, `accent`, `ink` and `paper`.

```ts
import { createVfx, cssColor, palettes } from "@/vfx";

const vfx = createVfx({ palette: palettes.ember });

// Or follow the page's own CSS variables. Run this again when the theme changes.
vfx.palette = { ...vfx.palette, accent: cssColor("var(--accent)"), line: cssColor("var(--violet)") };
```

The ready-made palettes are `sakura`, `night`, `ink`, `ember`, `mint` and `neon`.

## Lettering drawn by hand

The `word` effect sets its text in a font. To use a drawing in its place, give the engine the drawing as an SVG path under a name, then play that name:

```ts
vfx.lettering.set("don", { w: 520, h: 297, path: "M3 290C4 287 …" });
vfx.play("word", button, { text: "don", size: 80 });
```

`size` is the height of the letters in both cases. A drawn word looks the same on every device, where a font word depends on the fonts installed.

## Recipes and the press

A recipe plays several effects on one control as one reaction: `tap`, `impact`, `pop`, `sparkle`, `celebrate`, `deny` and `whoosh`. `press` makes the control itself squash while held and spring back. Held means a pointer on it, or the key that presses it (Enter, and Space on a button).

```ts
import { createVfx, impact, press } from "@/vfx";

const vfx = createVfx();
const handle = press(vfx, button);
button.addEventListener("click", () => impact(vfx, button, { press: handle, word: "POW!" }));
```

Each recipe is a short function in `recipes.ts`. Copy one and change it to make your own.

## Behind a control

`vfx.behind(element)` returns a canvas placed behind the element, so a burst shows around the control and not over its label. Pass it as `layer`. It sets `isolation: isolate` on the element's parent, and the canvas reaches 120px past the element, so a control near the edge of the page needs `overflow-x: clip` on a container.

## An effect of your own

```ts
import { defineEffect, num } from "@/vfx";

const ping = defineEffect({
  name: "ping",
  group: "impact",
  about: "One circle that grows and thins.",
  params: { radius: num(30, 5, 200), life: num(0.4, 0.1, 2) },
  spawn(stage, x, y, o) {
    stage.add(o.life, (g, k) => {
      g.strokeStyle = stage.P.line;
      g.lineWidth = 4 * stage.w * (1 - k);
      g.beginPath();
      g.arc(x, y, o.radius * k, 0, Math.PI * 2);
      g.stroke();
    });
  },
});

vfx.run(ping, button, { radius: 60 });
```

`k` runs from 0 to 1 over the effect's life. Use `stage.rnd` for anything random, so a seed can repeat it.

## Reduced motion, print and tests

Under `prefers-reduced-motion` nothing is drawn and `press` moves nothing. Make sure every state change still happens without the effect.

Every canvas the engine adds carries a `data-vfx` attribute, so one rule keeps effects out of print: `canvas[data-vfx] { display: none }`.

For a test, stop the clock and step it:

```ts
vfx.paused = true;
vfx.play("burst", { x: 200, y: 200 }, { seed: 1 });
vfx.advance(0.1); // seconds
```

## Where it came from

This library grew from the core of [Sakuga VFX](https://github.com/finktheartist/sakuga-vfx) by Justin Finkelman, which is under the MIT licence. Thirteen of the effects, the spring, the clock and the cel shading began as its code and were rewritten here in TypeScript with settings of their own. The other thirteen effects, the palettes, lettering drawn from any font and the settings every effect takes are new.

The MIT licence lets you use, change and share this freely. Its one condition is that `LICENSE` in this folder, with his copyright line, stays with the code.
