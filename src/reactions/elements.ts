import type { Layer, Lettering, SakugaFX, Squash, Spring } from "./sakuga";

/**
 * The site's own reactions, built on the Sakuga core.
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
 * Under prefers-reduced-motion the core draws nothing, and the springs here
 * are skipped, so every effect is dropped and every state still changes.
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

export function defineReactions(fx: SakugaFX): void {
  /** The squash on press. Skipped under reduced motion, where nothing should move. */
  const press = (control: HTMLElement, options: { low: number; wide: number }): Squash | null =>
    fx.calm ? null : fx.squashy(control, options);

  class RxLink extends fx.Base implements RxLinkElement {
    private control: HTMLElement | null = null;
    private squash: Squash | null = null;
    private back: Layer | null = null;
    private run = 0;

    render() {
      return "<slot></slot>";
    }

    setup() {
      const control = (this.control = this.querySelector<HTMLElement>("a, button"));
      if (!control) return;

      if (this.getAttribute("variant") !== "primary") {
        this.squash = press(control, { low: 0.72, wide: 0.3 });
        control.addEventListener("click", () => this.tap());
        return;
      }

      this.squash = press(control, { low: 0.5, wide: 0.24 });
      this.back = this.backLayer();
      control.addEventListener("pointerdown", () => {
        const c = fx.at(control);
        fx.ticks(c.x, c.y - c.h / 2 - 6, { dir: -Math.PI / 2, n: 3, r: 4, len: 14, fan: 0.5 });
        fx.wob(c.x - c.w / 2 - 6, c.y, { dir: -1, r: 10, life: 0.3 });
        fx.wob(c.x + c.w / 2 + 6, c.y, { dir: 1, r: 10, life: 0.3 });
      });
      control.addEventListener("click", () => this.impact());
    }

    /** Every quiet link and the theme button. */
    tap() {
      const { control, squash } = this;
      if (!control) return;
      const c = fx.at(control, 1, 0);
      if (squash && !fx.calm) {
        squash.s.x = Math.min(squash.s.x, 0.8);
        squash.s.v += 4;
      }
      fx.ticks(c.x - 8, c.y - 4, { dir: -1.05, n: 3, r: 5, len: 17, fan: 0.36, life: 0.5 });
      // The theme button adds a glint.
      if (control.matches("[data-theme-toggle]")) fx.kira(c.x + 12, c.y + 30, { r: 11, life: 0.7 });
    }

    /** "Email me": the one big hit on the site. */
    impact() {
      const { control, squash } = this;
      if (!control) return;
      const c = fx.at(control);
      const run = ++this.run;

      if (squash && !fx.calm) {
        squash.s.x = Math.min(squash.s.x, 0.6);
        squash.pop.x = 1.24;
        squash.tilt.x = -5;
        control.classList.add("inv"); // the impact frame
        fx.later(190, () => control.classList.remove("inv"));
      }
      fx.burst(c.x, c.y, { r: 98, spikes: 17, life: 0.48, layer: this.back ?? undefined });
      fx.shards(c.x, c.y, { n: 11, speed: 260, size: 9, life: 0.95, arc: 6.28, grav: 300 });
      for (const [dx, dy] of [
        [-1, -0.5],
        [1, -1],
        [-1, 0.9],
        [1, 1],
      ]) {
        fx.puff(c.x + dx * (c.w / 2 + 6), c.y + dy * 26, {
          size: fx.rnd(12, 16),
          n: 5,
          vx: dx * 46,
          vy: dy * 30 - 6,
          life: fx.rnd(0.75, 1.05),
        });
      }
      fx.sfx("don", c.x + 14, c.y - 82, { size: 150, rot: -0.12, life: 1.05 });
      fx.ticks(c.x - 96, c.y - 70, { dir: -2.4, n: 2, r: 4, len: 22, life: 0.45 });
      fx.ticks(c.x + 110, c.y - 60, { dir: -0.7, n: 2, r: 4, len: 22, life: 0.45 });

      fx.later(200, () => {
        if (run !== this.run) return;
        if (squash && !fx.calm) squash.s.x = 1.22;
        fx.wob(c.x - c.w / 2 - 8, c.y, { dir: -1 });
        fx.wob(c.x + c.w / 2 + 8, c.y, { dir: 1 });
        fx.donut(c.x + 6, c.y - 44, { r: 30, vx: 22, vy: -52, life: 1.25 });
        fx.later(90, () => fx.donut(c.x + 54, c.y - 50, { r: 18, vx: 34, vy: -40, life: 1.1 }));
      });
    }

    frame(dt: number) {
      this.squash?.step(dt);
    }
  }

  /** The lettering style for each word. */
  const lettering: Record<string, Lettering> = { pon: fx.hollow(), zuza: fx.dotted() };

  class RxPath extends fx.Base implements RxPathElement {
    private button: HTMLElement | null = null;
    private from: HTMLElement | null = null;
    private to: HTMLElement | null = null;
    private squash: Squash | null = null;
    private pop: Spring = new fx.Spring(1, 300, 12);
    private tilt: Spring = new fx.Spring(0, 260, 10);
    private back: Layer | null = null;
    private run = 0;

    render() {
      return "<slot></slot>";
    }

    setup() {
      this.button = this.querySelector<HTMLElement>(".cut-btn");
      this.from = this.querySelector<HTMLElement>(".from");
      this.to = this.querySelector<HTMLElement>(".to");
      if (!this.button || !this.from || !this.to) return;
      this.squash = press(this.button, { low: 0.6, wide: 0.3 });
      this.back = this.backLayer();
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

      const a = fx.at(from);
      const k = fx.at(button, 1, 0);
      fx.ticks(k.x - 4, k.y + 2, { dir: -0.9, n: 3, r: 4, len: 13, fan: 0.4, life: 0.4 });
      fx.slash(a.x, a.y, { len: a.w + 56, ang: -0.16, life: 0.4, thick: 12 });

      fx.later(170, () => {
        if (run !== this.run) return;
        // Measure the words, not their box: a wrapped outcome is narrower than its line.
        const b = fx.at(to.querySelector("span") ?? to);
        if (!fx.calm) {
          this.pop.x = 1.3;
          this.tilt.x = -4;
        }
        fx.burst(b.x, b.y, { r: inRow ? 54 : 52, spikes: 15, life: 0.44, layer: this.back ?? undefined });
        if (inRow) fx.puff(b.x - b.w / 4, b.y + b.h / 2 + 10, { size: 9, n: 4, vx: -20, vy: 10, life: 0.8 });
        else fx.puff(b.x - b.w / 2 - 6, b.y + 10, { size: 9, n: 4, vx: -34, vy: -6, life: 0.8 });
        fx.puff(b.x + b.w / 2 + 6, b.y + 8, { size: 10, n: 4, vx: 36, vy: -10, life: 0.9 });
        fx.kira(b.x + b.w / 2 + 12, b.y - b.h / 2 - 6, { r: 12, life: 0.8 });

        // The word lands clear of the text: right of the outcome in a row,
        // right of the arrow when the line is stacked.
        const style = { rot: -0.1, life: 1, ...lettering[word] };
        if (inRow) fx.sfx(word, b.x + b.w / 2 + 66, b.y + 12, { size: 96, ...style });
        else if (stacked) fx.sfx(word, k.x + 98, k.y + 26, { size: 84, ...style });
        else fx.sfx(word, k.x + 84, k.y + 14, { size: 92, ...style });
      });
    }

    frame(dt: number) {
      if (!this.to) return;
      this.squash?.step(dt);
      const p = this.pop.step(dt);
      const r = this.tilt.step(dt);
      const still = Math.abs(p - 1) < 0.001 && Math.abs(this.pop.v) < 0.01 && Math.abs(r) < 0.02;
      this.to.style.transform = still ? "" : `rotate(${r}deg) scale(${p})`;
    }
  }

  class RxCopy extends fx.Base implements RxCopyElement {
    private button: HTMLElement | null = null;
    private squash: Squash | null = null;

    render() {
      return "<slot></slot>";
    }

    setup() {
      this.button = this.querySelector<HTMLElement>("button");
      if (this.button) this.squash = press(this.button, { low: 0.72, wide: 0.3 });
    }

    /** Called once the copy has worked. The label has already changed. */
    hit() {
      const { button, squash } = this;
      if (!button) return;
      const corner = fx.at(button, 1, 0);
      const right = fx.at(button, 1, 0.5);
      if (squash && !fx.calm) {
        squash.pop.x = 1.16;
        squash.tilt.x = -4;
      }
      fx.ticks(corner.x - 8, corner.y - 4, { dir: -1.05, n: 3, r: 5, len: 17, fan: 0.36, life: 0.5 });
      fx.kira(corner.x - 2, corner.y + 2, { r: 11, life: 0.7 });
      // Right of the button, where the line is empty.
      fx.sfx("kachi", right.x + 56, right.y - 4, { size: 82, rot: -0.12, life: 0.95 });
    }

    frame(dt: number) {
      this.squash?.step(dt);
    }
  }

  fx.define("rx-link", RxLink);
  fx.define("rx-path", RxPath);
  fx.define("rx-copy", RxCopy);
}

/**
 * Points the effects at the theme's colours. They are drawn on a canvas, so
 * they cannot read CSS variables themselves. In the dark theme a burst gets a
 * dark fill, or light text on it would be unreadable for a moment.
 */
export function syncPalette(fx: SakugaFX): void {
  const dark = document.documentElement.dataset.theme === "dark";
  const probe = document.createElement("i");
  probe.style.cssText = "position:absolute;visibility:hidden";
  document.body.append(probe);
  const read = (token: string) => {
    probe.style.color = `var(--${token})`;
    const [r, g, b] = (getComputedStyle(probe).color.match(/[\d.]+/g) ?? []).map(Number);
    if ([r, g, b].some((value) => value === undefined || Number.isNaN(value))) return undefined;
    return `#${[r, g, b].map((value) => Math.round(value).toString(16).padStart(2, "0")).join("")}`;
  };

  const paper = read("paper");
  fx.P.fill = read(dark ? "chip" : "paper") ?? fx.P.fill;
  fx.P.shade = read("soft") ?? fx.P.shade;
  fx.P.line = read("violet") ?? fx.P.line;
  fx.P.accent = read("accent") ?? fx.P.accent;
  fx.P.ink = read("ink") ?? fx.P.ink;
  if (paper) fx.P.sfx = [dark ? "#ffffff" : (read("ink") ?? fx.P.sfx[0]), paper];
  probe.remove();
}
