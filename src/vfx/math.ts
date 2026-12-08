/** The small maths every effect uses: easing, a spring and a random source that can be seeded. */

export const TAU = Math.PI * 2;

export const clamp = (value: number, low = 0, high = 1) => Math.min(high, Math.max(low, value));

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Each takes 0 to 1. `out` arrives fast and settles, `in` leaves slowly then quickly, `back` overshoots. */
export const ease = {
  out: (t: number) => 1 - (1 - t) ** 3,
  in: (t: number) => t * t * t,
  back: (t: number) => 1 + 2.70158 * (t - 1) ** 3 + 1.70158 * (t - 1) ** 2,
};

/** A spring: what makes a control overshoot and settle instead of stopping dead. */
export class Spring {
  v = 0;
  to: number;

  constructor(
    public x = 0,
    public stiffness = 300,
    public damping = 20,
  ) {
    this.to = x;
  }

  step(dt: number): number {
    if (!(dt > 0)) return this.x;
    // Small fixed steps, so a long frame cannot make the spring explode.
    let steps = Math.ceil(dt / 0.008);
    const h = dt / steps;
    while (steps--) {
      this.v += (-this.stiffness * (this.x - this.to) - this.damping * this.v) * h;
      this.x += this.v * h;
    }
    return this.x;
  }

  /** True once it has stopped at its target. */
  get still(): boolean {
    return Math.abs(this.x - this.to) < 0.001 && Math.abs(this.v) < 0.01;
  }
}

export interface Random {
  /** rnd() is 0 to 1, rnd(a) is 0 to a, rnd(a, b) is a to b. */
  (a?: number, b?: number): number;
  pick<T>(items: readonly T[]): T;
}

/** A random source. Give it a seed and an effect plays the same way every time. */
export function random(seed?: number): Random {
  let state = (seed ?? Math.random() * 2 ** 32) >>> 0;
  const next = () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const rnd = ((a = 1, b?: number) => (b === undefined ? next() * a : a + next() * (b - a))) as Random;
  rnd.pick = (items) => items[Math.floor(next() * items.length)];
  return rnd;
}
