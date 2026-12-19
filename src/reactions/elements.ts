import { THEME_EVENT } from "@/lib/theme";
import { createVfx, cssColor, press, type Layer, type Press, type Vfx } from "@/vfx";
import { getVfx, setVfx } from "./vfx";
import { words } from "./words";

/**
 * The site's own reactions, built on the effects in src/vfx.
 *
 * Each is a custom element that wraps a real link or button, so the control
 * works before this runs and with scripting off. The element only decorates:
 * whatever the press does (navigate, copy, switch theme) happens in the
 * control itself, at once.
 *
 *   <rx-link>                   a small squash and three wedges
 *   <rx-link variant="primary"> the full impact, with ドン
 *   <rx-path word="pon">        a path line: slash the problem, land the outcome
 *   <rx-copy>                   a squash, wedges, a glint and カチッ
 *
 * Under prefers-reduced-motion the engine draws nothing and press() moves
 * nothing, so every effect is dropped and every state still changes.
 */

export interface RxLinkElement extends HTMLElement {
  tap(): void;
  impact(): void;
}

export interface RxPathElement extends HTMLElement {
  play(): void;
}

export interface RxCopyElement extends HTMLElement {
  hit(): void;
}

/** A drift given as a speed across and a speed down, as an angle and a speed. */
const drift = (vx: number, vy: number) => ({ dir: Math.atan2(vy, vx), drift: Math.hypot(vx, vy) });

/** The lettering is placed by its width; the word effect takes the height of the letters. */
const tall = (name: string, wide: number) => (wide * (words[name]?.h ?? 297)) / (words[name]?.w ?? 520);

/** Two of the words have a look of their own, in the same colours in both themes. */
const fixed = { paper: "#ffffff", ink: "#1d1a4a" };
const lettering: Record<string, { look: "hollow" | "dots"; colors: typeof fixed }> = {
  pon: { look: "hollow", colors: fixed },
  zuza: { look: "dots", colors: fixed },
};

/** A wrapper that finds its control once, the first time it is on the page. */
abstract class Reaction extends HTMLElement {
  private ready = false;

  connectedCallback() {
    if (this.ready) return;
    this.ready = true;
    this.setup();
  }

  protected abstract setup(): void;
}

function defineReactions(vfx: Vfx): void {
  class RxLink extends Reaction implements RxLinkElement {
    private control: HTMLElement | null = null;
    private body: Press | null = null;
    private back: Layer | undefined;
    private run = 0;

    protected setup() {
      const control = (this.control = this.querySelector<HTMLElement>("a, button"));
      if (!control) return;

      if (this.getAttribute("variant") !== "primary") {
        this.body = press(vfx, control, { low: 0.72, wide: 0.3 });
        control.addEventListener("click", () => this.tap());
        return;
      }

      this.body = press(vfx, control, { low: 0.5, wide: 0.24 });
      control.addEventListener("pointerdown", () => {
        const c = vfx.at(control);
        vfx.play("ticks", { x: c.x, y: c.y - c.h / 2 - 6 }, { dir: -Math.PI / 2, gap: 4, length: 14, fan: 0.5 });
        vfx.play("wobble", { x: c.x - c.w / 2 - 6, y: c.y }, { side: "left", radius: 10, life: 0.3 });
        vfx.play("wobble", { x: c.x + c.w / 2 + 6, y: c.y }, { side: "right", radius: 10, life: 0.3 });
      });
      control.addEventListener("click", () => this.impact());
    }

    /** Every quiet link and the theme button. */
    tap() {
      const { control, body } = this;
      if (!control) return;
      const c = vfx.at(control, 1, 0);
      if (body && !vfx.calm) {
        body.squash.v += 4;
        body.kick({ squash: Math.min(body.squash.x, 0.8) });
      }
      vfx.play("ticks", { x: c.x - 8, y: c.y - 4 }, { dir: -1.05, gap: 5, length: 17, fan: 0.36, life: 0.5 });
      // The theme button adds a glint.
      if (control.matches("[data-theme-toggle]")) {
        vfx.play("glint", { x: c.x + 12, y: c.y + 30 }, { radius: 11, life: 0.7 });
      }
    }

    /** "Email me": the one big hit on the site. */
    impact() {
      const { control, body } = this;
      if (!control) return;
      const c = vfx.at(control);
      const run = ++this.run;

      if (!vfx.calm) {
        body?.kick({ squash: Math.min(body.squash.x, 0.6), pop: 1.24, tilt: -5 });
        control.classList.add("inv"); // the impact frame
        vfx.later(190, () => control.classList.remove("inv"));
        // The burst goes off behind the button, not over its label.
        this.back ??= vfx.behind(control, 160);
      }
      vfx.play("burst", c, { radius: 98, spikes: 17, life: 0.48, layer: this.back });
      vfx.play("shards", c, { n: 11, speed: 260, size: 9, life: 0.95, arc: 6.28, gravity: 300 });
      for (const [dx, dy] of [
        [-1, -0.5],
        [1, -1],
        [-1, 0.9],
        [1, 1],
      ]) {
        vfx.play(
          "puff",
          { x: c.x + dx * (c.w / 2 + 6), y: c.y + dy * 26 },
          { size: 12 + Math.random() * 4, ...drift(dx * 46, dy * 30 - 6), life: 0.75 + Math.random() * 0.3 },
        );
      }
      vfx.play("word", { x: c.x + 14, y: c.y - 82 }, { text: "don", size: tall("don", 150), tilt: -0.12, life: 1.05 });
      vfx.play("ticks", { x: c.x - 96, y: c.y - 70 }, { dir: -2.4, n: 2, gap: 4, length: 22, life: 0.45 });
      vfx.play("ticks", { x: c.x + 110, y: c.y - 60 }, { dir: -0.7, n: 2, gap: 4, length: 22, life: 0.45 });

      vfx.later(200, () => {
        if (run !== this.run) return;
        body?.kick({ squash: 1.22 });
        vfx.play("wobble", { x: c.x - c.w / 2 - 8, y: c.y }, { side: "left" });
        vfx.play("wobble", { x: c.x + c.w / 2 + 8, y: c.y }, { side: "right" });
        vfx.play("smokeRing", { x: c.x + 6, y: c.y - 44 }, { radius: 30, ...drift(22, -52), life: 1.25 });
        vfx.play("smokeRing", { x: c.x + 54, y: c.y - 50 }, { radius: 18, ...drift(34, -40), life: 1.1, delay: 90 });
      });
    }
  }

  class RxPath extends Reaction implements RxPathElement {
    private button: HTMLElement | null = null;
    private from: HTMLElement | null = null;
    private to: HTMLElement | null = null;
    /** The outcome's own pop and tilt. It does not squash when held: low is 1. */
    private outcome: Press | null = null;
    private back: Layer | undefined;
    private run = 0;

    protected setup() {
      this.button = this.querySelector<HTMLElement>(".cut-btn");
      this.from = this.querySelector<HTMLElement>(".from");
      this.to = this.querySelector<HTMLElement>(".to");
      if (!this.button || !this.from || !this.to) return;
      press(vfx, this.button, { low: 0.6, wide: 0.3 });
      this.outcome = press(vfx, this.to, { low: 1 });
    }

    /**
     * Plays the line as a short cut: the problem is slashed, then the outcome
     * lands with one word. The struck-through and highlighted state is set by
     * the component that renders the line; this only draws.
     */
    play() {
      const { button, from, to } = this;
      if (!button || !from || !to) return;
      const run = ++this.run;
      const word = this.getAttribute("word") || "pon";
      const stacked = this.classList.contains("stack");
      const inRow = getComputedStyle(this).flexDirection === "row";

      const a = vfx.at(from);
      const k = vfx.at(button, 1, 0);
      vfx.play("ticks", { x: k.x - 4, y: k.y + 2 }, { dir: -0.9, gap: 4, length: 13, fan: 0.4, life: 0.4 });
      vfx.play("slash", a, { length: a.w + 56, dir: -0.16, life: 0.4, thick: 12 });

      vfx.later(170, () => {
        if (run !== this.run) return;
        // Measure the words, not their box: a wrapped outcome is narrower than its line.
        const b = vfx.at(to.querySelector("span") ?? to);
        this.outcome?.kick({ pop: 1.3, tilt: -4 });
        if (!vfx.calm) this.back ??= vfx.behind(to, 100);
        vfx.play("burst", b, { radius: inRow ? 54 : 52, spikes: 15, life: 0.44, layer: this.back });
        if (inRow) {
          vfx.play("puff", { x: b.x - b.w / 4, y: b.y + b.h / 2 + 10 }, { size: 9, n: 4, ...drift(-20, 10), life: 0.8 });
        } else {
          vfx.play("puff", { x: b.x - b.w / 2 - 6, y: b.y + 10 }, { size: 9, n: 4, ...drift(-34, -6), life: 0.8 });
        }
        vfx.play("puff", { x: b.x + b.w / 2 + 6, y: b.y + 8 }, { size: 10, n: 4, ...drift(36, -10), life: 0.9 });
        vfx.play("glint", { x: b.x + b.w / 2 + 12, y: b.y - b.h / 2 - 6 }, { radius: 12, life: 0.8 });

        // The word lands clear of the text: right of the outcome in a row,
        // right of the arrow when the line is stacked.
        const style = { text: word, tilt: -0.1, life: 1, ...lettering[word] };
        if (inRow) vfx.play("word", { x: b.x + b.w / 2 + 66, y: b.y + 12 }, { size: tall(word, 96), ...style });
        else if (stacked) vfx.play("word", { x: k.x + 98, y: k.y + 26 }, { size: tall(word, 84), ...style });
        else vfx.play("word", { x: k.x + 84, y: k.y + 14 }, { size: tall(word, 92), ...style });
      });
    }
  }

  class RxCopy extends Reaction implements RxCopyElement {
    private button: HTMLElement | null = null;
    private body: Press | null = null;

    protected setup() {
      this.button = this.querySelector<HTMLElement>("button");
      if (this.button) this.body = press(vfx, this.button, { low: 0.72, wide: 0.3 });
    }

    /** Called once the copy has worked. The label has already changed. */
    hit() {
      const { button, body } = this;
      if (!button) return;
      const corner = vfx.at(button, 1, 0);
      const right = vfx.at(button, 1, 0.5);
      body?.kick({ pop: 1.16, tilt: -4 });
      // When the button has wrapped under the address, its top corner is on
      // the address, so the wedges and the glint go to its right side.
      const mail = this.parentElement?.querySelector("a");
      const under = !!mail && button.getBoundingClientRect().top >= mail.getBoundingClientRect().bottom - 2;
      const ticks = { gap: 5, length: 17, fan: 0.36, life: 0.5 };
      if (under) {
        vfx.play("ticks", { x: right.x + 8, y: right.y - 6 }, { dir: -0.45, ...ticks });
        vfx.play("glint", { x: right.x + 14, y: right.y + 15 }, { radius: 11, life: 0.7 });
      } else {
        vfx.play("ticks", { x: corner.x - 8, y: corner.y - 4 }, { dir: -1.05, ...ticks });
        vfx.play("glint", { x: corner.x - 2, y: corner.y + 2 }, { radius: 11, life: 0.7 });
      }
      // The word goes right of the button, where the line is empty, and stays inside the card.
      const card = this.closest(".card");
      const edge = card ? vfx.at(card, 1, 0.5).x - 12 : Infinity;
      vfx.play(
        "word",
        { x: Math.max(right.x + 46, Math.min(right.x + 56, edge - 41)), y: right.y - 4 },
        { text: "kachi", size: tall("kachi", 82), tilt: -0.12, life: 0.95 },
      );
    }
  }

  for (const [tag, element] of [
    ["rx-link", RxLink],
    ["rx-path", RxPath],
    ["rx-copy", RxCopy],
  ] as const) {
    if (!customElements.get(tag)) customElements.define(tag, element);
  }
}

/**
 * Points the effects at the theme's colours. They are drawn on a canvas, so
 * they cannot read CSS variables themselves. In the dark theme a burst gets a
 * dark fill, or light text on it would be unreadable for a moment.
 */
function syncPalette(vfx: Vfx): void {
  const dark = document.documentElement.dataset.theme === "dark";
  const token = (name: string) => cssColor(`var(--${name})`);
  vfx.palette = {
    fill: token(dark ? "chip" : "paper"),
    shade: token("soft"),
    line: token("violet"),
    accent: token("accent"),
    ink: dark ? "#ffffff" : token("ink"),
    paper: token("paper"),
  };
}

/** Makes the engine, gives it the site's lettering and colours, and defines the reactions. Safe to call twice. */
export function startReactions(): Vfx {
  const had = getVfx();
  if (had) return had;
  // --z-fx in globals.css: over the page and the header, and it takes no presses.
  const vfx = createVfx({ zIndex: 40 });
  for (const [name, word] of Object.entries(words)) vfx.lettering.set(name, word);
  syncPalette(vfx);
  window.addEventListener(THEME_EVENT, () => syncPalette(vfx));
  setVfx(vfx);
  defineReactions(vfx);
  return vfx;
}
