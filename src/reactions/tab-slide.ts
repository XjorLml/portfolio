import { Spring } from "@/vfx/math";
import { getVfx } from "./vfx";

/**
 * The raised tab that slides to the one you pick, stretching as it goes, and
 * lands with wedges above it, a puff at the side it came from and speed lines
 * behind it.
 *
 * It only moves the indicator: which tab is selected is the component's
 * business. Before the effects engine has loaded, and under reduced motion,
 * the indicator is simply placed.
 */
export interface TabSlide {
  /** Moves the indicator to a tab. quiet places it there with no slide and no effects. */
  go(tab: HTMLElement, quiet?: boolean): void;
  dispose(): void;
}

/** Close enough to a pixel that the eye cannot tell. */
const rested = (spring: Spring) => Math.abs(spring.x - spring.to) < 0.05 && Math.abs(spring.v) < 0.5;

/** A drift given as a speed across and a speed down, as an angle and a speed. */
const drift = (vx: number, vy: number) => ({ dir: Math.atan2(vy, vx), drift: Math.hypot(vx, vy) });

export function tabSlide(indicator: HTMLElement): TabSlide {
  const left = new Spring(0, 320, 23);
  const width = new Spring(10, 320, 26);
  const lift = new Spring(0, 420, 13);
  let placed = false;
  let landing: HTMLElement | null = null;
  let from = 1;
  let stop: (() => void) | null = null;

  const paint = (x: number, wide: number, up: number) => {
    indicator.style.transform = `translate(${x}px, ${up}px)`;
    indicator.style.width = `${wide}px`;
    indicator.dataset.set = "";
  };

  const settle = () => {
    stop?.();
    stop = null;
    landing = null;
    left.x = left.to;
    width.x = width.to;
    left.v = width.v = lift.v = lift.x = 0;
    paint(left.to, width.to, 0);
  };

  const land = (tab: HTMLElement) => {
    const vfx = getVfx();
    if (!vfx) return;
    const c = vfx.at(tab);
    lift.x = -7;
    vfx.play("ticks", { x: c.x, y: c.y - c.h / 2 - 12 }, { dir: -Math.PI / 2, gap: 4, length: 15, fan: 0.5, life: 0.5 });
    vfx.play("puff", { x: c.x - from * (c.w / 2 + 12), y: c.y - 6 }, { size: 9, n: 4, ...drift(-from * 20, -12), life: 0.7 });
    vfx.play(
      "puff",
      { x: c.x - from * (c.w / 2 + 20), y: c.y + 14 },
      { size: 6, n: 3, ...drift(-from * 14, -18), life: 0.55, delay: 90 },
    );
    vfx.play("lines", { x: c.x - (from * c.w) / 2, y: c.y }, { n: 4, dir: from > 0 ? Math.PI : 0, length: 34, spread: 10 });
  };

  const frame = (dt: number) => {
    const x = left.step(dt);
    // It stretches with its speed, and the stretch trails behind it.
    const wide = width.step(dt) + Math.min(46, Math.abs(left.v) * 0.06);
    paint(x - (left.v < 0 ? 0 : wide - width.x), wide, lift.step(dt));
    if (landing && Math.abs(x - left.to) < 3) {
      const tab = landing;
      landing = null;
      land(tab);
    }
    if (!landing && rested(left) && rested(width) && rested(lift)) settle();
  };

  return {
    go(tab, quiet = false) {
      const vfx = getVfx();
      const sliding = stop !== null;
      if (!quiet) from = Math.sign(tab.offsetLeft - left.to) || 1;
      left.to = tab.offsetLeft;
      width.to = tab.offsetWidth;
      // The selected tab is set in bold, which changes the row's width a frame
      // after the press. A slide that is under way carries on to the new place.
      if (quiet && sliding) return;
      if (quiet || !placed || !vfx || vfx.calm) {
        placed = true;
        settle();
        return;
      }
      landing = tab;
      lift.x = -5;
      stop ??= vfx.frame(frame);
    },
    dispose() {
      stop?.();
      stop = null;
    },
  };
}
