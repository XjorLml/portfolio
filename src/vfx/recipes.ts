import type { CommonOptions } from "./engine";
import { TAU } from "./math";
import type { Press } from "./press";
import type { Vfx } from "./vfx";

/**
 * Recipes: several effects played together on one element, timed as one
 * reaction. Each is an ordinary function, so copy one and change it to make
 * your own. Options given to a recipe are passed to every effect in it.
 */
export interface RecipeOptions extends CommonOptions {
  /** The press() handle for the same element, if it has one, so the control itself joins in. */
  press?: Press;
}

export interface WordOptions extends RecipeOptions {
  /** The sound-effect word. false leaves it out. */
  word?: string | false;
}

const split = <O extends RecipeOptions>({ press, ...common }: O) => ({ press, common });

/** A small acknowledgement: three wedges off the top right corner. For every quiet control. */
export function tap(vfx: Vfx, el: Element, options: RecipeOptions = {}): void {
  const { press, common } = split(options);
  const corner = vfx.at(el, 1, 0);
  press?.kick({ squash: 0.8 });
  vfx.play("ticks", { x: corner.x - 8, y: corner.y - 4 }, { dir: -1.05, gap: 5, length: 17, fan: 0.36, life: 0.5, ...common });
}

/** The big hit: a burst behind the control, crystals, four clouds, a word above it, then smoke rings. One per page. */
export function impact(vfx: Vfx, el: HTMLElement, options: WordOptions = {}): void {
  const { word = "ドン!", ...rest } = options;
  const { press, common } = split(rest);
  const c = vfx.at(el);
  press?.kick({ squash: 0.6, pop: 1.24, tilt: -5 });
  vfx.play("burst", c, { radius: 98, spikes: 17, life: 0.48, layer: vfx.behind(el), ...common });
  vfx.play("shards", c, { n: 11, speed: 260, size: 9, life: 0.95, arc: TAU, gravity: 300, ...common });
  for (const [dx, dy] of [
    [-1, -0.5],
    [1, -1],
    [-1, 0.9],
    [1, 1],
  ]) {
    vfx.play(
      "puff",
      { x: c.x + dx * (c.w / 2 + 6), y: c.y + dy * 26 },
      { size: 14, dir: Math.atan2(dy * 30 - 6, dx * 46), drift: Math.hypot(dx * 46, dy * 30 - 6), life: 0.9, ...common },
    );
  }
  if (word) vfx.play("word", { x: c.x + 10, y: c.y - c.h / 2 - 48 }, { text: word, size: 58, life: 1.05, ...common });
  vfx.play("ticks", { x: c.x - 96, y: c.y - 70 }, { dir: -2.4, n: 2, gap: 4, length: 22, life: 0.45, ...common });
  vfx.play("ticks", { x: c.x + 110, y: c.y - 60 }, { dir: -0.7, n: 2, gap: 4, length: 22, life: 0.45, ...common });
  vfx.later(200, () => {
    vfx.play("wobble", c, { side: "both", gap: c.w / 2 + 8, ...common });
    vfx.play("smokeRing", { x: c.x + 6, y: c.y - 44 }, { radius: 30, life: 1.25, ...common });
    vfx.play("smokeRing", { x: c.x + 54, y: c.y - 50 }, { radius: 18, life: 1.1, delay: 90, ...common });
  });
}

/** Something changed for the better: rays round the control and a glint on its corner. */
export function pop(vfx: Vfx, el: Element, options: RecipeOptions = {}): void {
  const { press, common } = split(options);
  const c = vfx.at(el);
  const corner = vfx.at(el, 1, 0);
  press?.kick({ pop: 1.16, tilt: -4 });
  vfx.play("rays", c, { n: 10, gap: Math.max(c.w, c.h) / 2 + 6, length: 14, ...common });
  vfx.play("glint", { x: corner.x - 2, y: corner.y + 2 }, { radius: 11, life: 0.7, ...common });
}

/** Done, and worth a moment: glints around the control and an underline drawn beneath it. */
export function sparkle(vfx: Vfx, el: Element, options: RecipeOptions = {}): void {
  const { press, common } = split(options);
  const c = vfx.at(el);
  press?.kick({ pop: 1.1 });
  vfx.play("twinkle", c, { n: 6, spread: c.w / 2 + 18, ...common });
  vfx.play("scribble", { x: c.x, y: c.y + c.h / 2 + 9 }, { width: c.w * 0.9, ...common });
}

/** A celebration: confetti thrown from both lower corners, glints, and a word if you give one. */
export function celebrate(vfx: Vfx, el: Element, options: WordOptions = {}): void {
  const { word = false, ...rest } = options;
  const { press, common } = split(rest);
  const c = vfx.at(el);
  press?.kick({ pop: 1.2, tilt: 4 });
  vfx.play("confetti", { x: c.x - c.w / 2, y: c.y }, { dir: -1.9, n: 14, ...common });
  vfx.play("confetti", { x: c.x + c.w / 2, y: c.y }, { dir: -1.25, n: 14, ...common });
  vfx.play("twinkle", c, { spread: c.w / 2 + 24, tint: "accent", ...common });
  if (word) vfx.play("word", { x: c.x, y: c.y - c.h / 2 - 44 }, { text: word, size: 52, look: "hollow", ...common });
}

/** No: the control shakes, with a hit mark and an anger mark on its corner. */
export function deny(vfx: Vfx, el: Element, options: RecipeOptions = {}): void {
  const { press, common } = split(options);
  const corner = vfx.at(el, 1, 0);
  press?.kick({ shift: 9 });
  vfx.play("cross", { x: corner.x - 4, y: corner.y + 2 }, { size: 20, ...common });
  vfx.play("anger", { x: corner.x + 16, y: corner.y - 14 }, { size: 11, delay: 80, ...common });
}

/** Speed: lines streak past the control and dust is kicked up behind it. `dir` is the way it is going. */
export function whoosh(vfx: Vfx, el: Element, options: RecipeOptions & { dir?: number } = {}): void {
  const { dir = 0, ...rest } = options;
  const { press, common } = split(rest);
  const c = vfx.at(el);
  const behind = dir + Math.PI;
  const tail = { x: c.x + Math.cos(behind) * (c.w / 2 + 8), y: c.y + Math.sin(behind) * (c.h / 2 + 8) };
  press?.kick({ squash: 0.85, tilt: 3 });
  vfx.play("lines", tail, { dir: behind, n: 9, length: 60, spread: c.h / 2 + 6, ...common });
  vfx.play("dust", { x: tail.x, y: c.y + c.h / 2 }, { dir: behind, length: 50, ...common });
}

/** The recipes as a list, for a gallery or a menu. */
export const recipes: { name: string; about: string; run(vfx: Vfx, el: HTMLElement, options?: RecipeOptions): void }[] = [
  { name: "tap", about: "Three wedges off the corner. For every quiet control.", run: tap },
  { name: "impact", about: "The big hit, with a word. One per page.", run: impact },
  { name: "pop", about: "Rays and a glint: something changed for the better.", run: pop },
  { name: "sparkle", about: "Glints and a drawn underline: done.", run: sparkle },
  { name: "celebrate", about: "Confetti from both corners.", run: celebrate },
  { name: "deny", about: "A shake, a hit mark and an anger mark: no.", run: deny },
  { name: "whoosh", about: "Speed lines and dust: it went that way.", run: whoosh },
];
