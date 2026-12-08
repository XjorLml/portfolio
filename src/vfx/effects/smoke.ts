import { angle, defineEffect, num } from "../effect";
import { clamp, ease, TAU } from "../math";

/** Smoke: lumpy shapes that swell with a little overshoot, drift and shrink away. */

export const puff = defineEffect({
  name: "puff",
  group: "smoke",
  about: "A puff of smoke: lobes swell out, roll and shrink away.",
  params: {
    /** Lobes around the middle one. */
    n: num(5, 0, 12, 1),
    size: num(13, 4, 60, 0.5),
    /** The way it drifts, and how fast in pixels a second. */
    dir: angle(-Math.PI / 2),
    drift: num(18, 0, 200),
    spread: num(1, 0.3, 2.5),
    life: num(0.8, 0.2, 3),
  },
  spawn(s, x, y, o) {
    const { rnd } = s;
    const vx = Math.cos(o.dir) * o.drift;
    const vy = Math.sin(o.dir) * o.drift;
    const lobes = [
      { a: 0, far: 0, r: o.size, phase: 0, roll: 1 },
      ...Array.from({ length: Math.round(o.n) }, (_, i) => ({
        a: (i / o.n) * TAU + rnd(0.6),
        far: rnd(0.25, 0.9) * o.size * o.spread,
        r: rnd(0.55, 1) * o.size,
        phase: rnd(TAU),
        roll: rnd(0.6, 1.3),
      })),
    ];
    s.add(o.life, (g, k, t) => {
      const grow = ease.back(clamp(t / 0.22));
      const die = 1 - ease.in(clamp((k - 0.55) / 0.45));
      const gone = ease.out(k);
      const px = x + vx * gone * o.life;
      const py = y + vy * gone * o.life;
      s.blob(
        g,
        lobes.map((lobe) => {
          const a = lobe.a + t * 0.9 * lobe.roll;
          const far = lobe.far * (0.5 + gone * 0.9);
          return [
            px + Math.cos(a) * far,
            py + Math.sin(a) * far - gone * 5 * lobe.roll,
            lobe.r * grow * die * (1 + Math.sin(t * 9 + lobe.phase) * 0.05),
          ] as const;
        }),
        { lw: 1.5, lx: 0.5, arcs: o.size > 6.5, deep: 1.5 },
      );
    });
  },
});

export const smokeRing = defineEffect({
  name: "smokeRing",
  group: "smoke",
  about: "A smoke ring: a lumpy hoop that drifts off, widens its hole and shrinks.",
  params: {
    radius: num(20, 6, 100),
    dir: angle(-1.03),
    drift: num(58, 0, 300),
    tilt: angle(-0.25),
    /** How lumpy the hoop is. */
    lumps: num(9, 0, 20, 1),
    life: num(1, 0.3, 3),
  },
  spawn(s, x, y, o) {
    const phase = s.rnd(TAU);
    const vx = Math.cos(o.dir) * o.drift;
    const vy = Math.sin(o.dir) * o.drift;
    const cos = Math.cos(o.tilt);
    const sin = Math.sin(o.tilt);
    s.add(o.life, (g, k, t) => {
      const sc = ease.back(clamp(t / 0.22)) * (1 - ease.in(clamp((k - 0.6) / 0.4)));
      if (sc < 0.03) return;
      const px = x + vx * ease.out(k) * o.life;
      const py = y + vy * ease.out(k) * o.life;
      const hole = 0.42 + 0.22 * k;
      const path = new Path2D();
      for (const [size, bump] of [
        [1, 0.09],
        [hole, 0.05],
      ]) {
        for (let i = 0; i <= 48; i++) {
          const a = (i / 48) * TAU;
          const r = o.radius * sc * size * (1 + bump * Math.sin(a * Math.round(o.lumps) + phase + t * 2));
          const ex = Math.cos(a) * r;
          const ey = Math.sin(a) * r * 0.52;
          if (i) path.lineTo(px + ex * cos - ey * sin, py + ex * sin + ey * cos);
          else path.moveTo(px + ex * cos - ey * sin, py + ex * sin + ey * cos);
        }
        path.closePath();
      }
      s.shape(g, path, { lw: 1.5, off: o.radius * 0.2, rule: "evenodd" });
    });
  },
});

export const dust = defineEffect({
  name: "dust",
  group: "smoke",
  about: "A trail of small puffs kicked up along a line, one after another, each smaller than the last.",
  params: {
    n: num(4, 2, 10, 1),
    size: num(9, 3, 30, 0.5),
    length: num(60, 10, 300),
    /** The way the trail runs from the point. */
    dir: angle(Math.PI),
    /** Milliseconds between one puff and the next. */
    stagger: num(50, 0, 300, 5),
    life: num(0.7, 0.2, 3),
  },
  spawn(s, x, y, o) {
    const count = Math.round(o.n);
    const vx = Math.cos(o.dir) * 14;
    const vy = Math.sin(o.dir) * 14 - 12;
    for (let i = 0; i < count; i++) {
      const along = (i / (count - 1)) * o.length;
      s.later(i * o.stagger, () =>
        puff.spawn(s, x + Math.cos(o.dir) * along, y + Math.sin(o.dir) * along, {
          n: 4,
          size: o.size * (1 - (i / count) * 0.5),
          dir: Math.atan2(vy, vx),
          drift: Math.hypot(vx, vy),
          spread: 1,
          life: o.life,
        }),
      );
    }
  },
});
