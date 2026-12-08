import { choice, defineEffect, num } from "../effect";

/** Glints: the sparkle on something that is clean, new or done. */

export const glint = defineEffect({
  name: "glint",
  group: "glints",
  about: "A four-pointed sparkle that opens, rocks a little and closes.",
  params: {
    radius: num(9, 3, 60, 0.5),
    tint: choice(["fill", "accent", "shade"], "fill"),
    /** How far it rocks from side to side, in radians. */
    rock: num(0.2, 0, 1),
    life: num(0.6, 0.2, 3),
  },
  spawn(s, x, y, o) {
    s.add(o.life, (g, k, t) => {
      const r = o.radius * Math.sin(k * Math.PI) ** 0.6;
      if (r < 0.4) return;
      const pinch = r * 0.16;
      g.translate(x, y);
      g.rotate(Math.sin(t * 3) * o.rock);
      const path = new Path2D();
      path.moveTo(0, -r);
      path.quadraticCurveTo(pinch, -pinch, r * 0.7, 0);
      path.quadraticCurveTo(pinch, pinch, 0, r);
      path.quadraticCurveTo(-pinch, pinch, -r * 0.7, 0);
      path.quadraticCurveTo(-pinch, -pinch, 0, -r);
      g.fillStyle = s.P[o.tint];
      g.fill(path);
      g.strokeStyle = o.tint === "accent" ? s.P.line : s.P.accent;
      g.lineWidth = 2 * s.w;
      g.stroke(path);
    });
  },
});

export const twinkle = defineEffect({
  name: "twinkle",
  group: "glints",
  about: "Several glints of different sizes that open one after another around a point.",
  params: {
    n: num(5, 2, 20, 1),
    spread: num(34, 5, 200),
    radius: num(7, 3, 40, 0.5),
    tint: choice(["fill", "accent", "shade"], "fill"),
    life: num(1, 0.3, 4, 0.05),
  },
  spawn(s, x, y, o) {
    const { rnd } = s;
    for (let i = 0; i < o.n; i++) {
      const px = x + rnd(-o.spread, o.spread);
      const py = y + rnd(-o.spread, o.spread) * 0.7;
      const radius = o.radius * rnd(0.6, 1.4);
      const life = o.life * rnd(0.4, 0.6);
      s.later(rnd(0, o.life * 450), () => glint.spawn(s, px, py, { radius, tint: o.tint, rock: 0.2, life }));
    }
  },
});
