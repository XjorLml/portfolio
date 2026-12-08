import { angle, choice, defineEffect, num } from "../effect";
import { clamp, ease, lerp, TAU } from "../math";

/** Drawn strokes: each arrives by its head racing ahead and leaves by its tail catching up. */

export const ticks = defineEffect({
  name: "ticks",
  group: "lines",
  about: "Accent wedges that point away from something and fly off it.",
  params: {
    n: num(3, 1, 12, 1),
    /** How far from the point the wedges start. */
    gap: num(16, 0, 80),
    length: num(9, 3, 60),
    dir: angle(-0.9),
    /** The angle between one wedge and the next. */
    fan: num(0.42, 0.05, 1.5),
    life: num(0.4, 0.1, 2),
  },
  spawn(s, x, y, o) {
    s.add(o.life, (g, k) => {
      const head = ease.out(clamp(k / 0.5));
      const tail = ease.in(clamp((k - 0.4) / 0.6));
      const from = o.gap + o.length * tail * 1.25;
      const to = o.gap + o.length * head * 1.25;
      if (to - from < 0.6) return;
      const half = 0.07 + 2.2 / (to + 8);
      g.fillStyle = s.P.accent;
      g.beginPath();
      for (let i = 0; i < o.n; i++) {
        const a = o.dir + (i - (o.n - 1) / 2) * o.fan;
        g.moveTo(x + Math.cos(a) * from, y + Math.sin(a) * from);
        g.lineTo(x + Math.cos(a - half) * to, y + Math.sin(a - half) * to);
        g.lineTo(x + Math.cos(a + half) * to, y + Math.sin(a + half) * to);
        g.closePath();
      }
      g.fill();
    });
  },
});

export const lines = defineEffect({
  name: "lines",
  group: "lines",
  about: "Speed lines: strokes that shoot out one way and thin away.",
  params: {
    n: num(7, 1, 30, 1),
    dir: angle(Math.PI),
    length: num(46, 10, 300),
    /** How far the lines sit either side of the point. */
    spread: num(26, 0, 150),
    thick: num(1.8, 0.5, 8, 0.1),
    life: num(0.3, 0.1, 2),
  },
  spawn(s, x, y, o) {
    const { rnd } = s;
    const cos = Math.cos(o.dir);
    const sin = Math.sin(o.dir);
    for (let i = 0; i < o.n; i++) {
      const aside = rnd(-o.spread, o.spread);
      const length = o.length * rnd(0.5, 1.3);
      const wait = rnd(0, 0.25);
      const width = o.thick * rnd(0.55, 1.45);
      const px = x - sin * aside;
      const py = y + cos * aside;
      s.add(o.life, (g, k) => {
        const kk = clamp((k - wait) / (1 - wait));
        if (kk <= 0) return;
        const head = ease.out(kk);
        const tail = ease.in(kk);
        g.strokeStyle = s.P.line;
        g.lineWidth = width * s.w * (1 - tail);
        g.beginPath();
        g.moveTo(px + cos * length * tail * 1.4, py + sin * length * tail * 1.4);
        g.lineTo(px + cos * length * (0.2 + head * 1.2), py + sin * length * (0.2 + head * 1.2));
        g.stroke();
      });
    }
  },
});

export const slash = defineEffect({
  name: "slash",
  group: "lines",
  about: "A slash: a crescent whose head races ahead and whose tail catches up.",
  params: {
    length: num(110, 20, 500),
    /** The way the cut runs. */
    dir: angle(-0.5),
    thick: num(15, 3, 60, 0.5),
    tint: choice(["accent", "shade", "line"], "accent"),
    life: num(0.42, 0.1, 2),
  },
  spawn(s, x, y, o) {
    const { P } = s;
    const R = o.length * 0.9;
    const cx = x - Math.cos(o.dir - Math.PI / 2) * R * 0.86;
    const cy = y - Math.sin(o.dir - Math.PI / 2) * R * 0.86;
    const start = o.dir - Math.PI / 2 - 0.62;
    const sweep = 1.24;
    s.add(o.life, (g, k) => {
      const head = ease.out(clamp(k / 0.42));
      const tail = ease.in(clamp((k - 0.22) / 0.78));
      if (head - tail < 0.01) return;
      const crescent = (thick: number) => {
        const path = new Path2D();
        const steps = 26;
        for (let i = 0; i <= steps; i++) {
          const a = start + sweep * lerp(tail, head, i / steps);
          if (i) path.lineTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R);
          else path.moveTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R);
        }
        for (let i = steps; i >= 0; i--) {
          const a = start + sweep * lerp(tail, head, i / steps);
          const r = R - thick * Math.sin((i / steps) * Math.PI) ** 0.7;
          path.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
        }
        path.closePath();
        return path;
      };
      g.fillStyle = P[o.tint];
      g.fill(crescent(o.thick));
      g.fillStyle = P.fill;
      g.fill(crescent(o.thick * 0.42));
      g.strokeStyle = P.line;
      g.lineWidth = 1.3 * s.w;
      g.stroke(crescent(o.thick));
    });
  },
});

export const wobble = defineEffect({
  name: "wobble",
  group: "lines",
  about: "Wobble marks: the little arcs beside something that has just stopped.",
  params: {
    side: choice(["right", "left", "both"], "right"),
    /** How far from the point each mark sits. For both sides, half the width of the thing. */
    gap: num(0, 0, 300),
    radius: num(16, 4, 80),
    arcs: num(2, 1, 4, 1),
    life: num(0.45, 0.1, 2),
  },
  spawn(s, x, y, o) {
    const sides = o.side === "both" ? [1, -1] : [o.side === "right" ? 1 : -1];
    s.add(o.life, (g, k) => {
      g.strokeStyle = s.P.line;
      g.lineWidth = 2.2 * s.w * (1 - k);
      if (g.lineWidth < 0.2) return;
      g.beginPath();
      for (const side of sides) {
        const cx = x + side * (o.gap - o.radius);
        const facing = side > 0 ? 0 : Math.PI;
        for (let i = 0; i < o.arcs; i++) {
          const r = o.radius + i * 7 + ease.out(k) * 8;
          g.moveTo(cx + Math.cos(facing - 0.45) * r, y + Math.sin(facing - 0.45) * r);
          g.arc(cx, y, r, facing - 0.45, facing + 0.45);
        }
      }
      g.stroke();
    });
  },
});

export const bolt = defineEffect({
  name: "bolt",
  group: "lines",
  about: "A lightning bolt: a jagged ribbon that strikes at once and thins to nothing.",
  params: {
    length: num(90, 20, 400),
    dir: angle(Math.PI / 2),
    /** How far each corner swings to the side. */
    zig: num(14, 0, 60),
    segments: num(6, 2, 16, 1),
    thick: num(9, 2, 30, 0.5),
    life: num(0.4, 0.1, 2),
  },
  spawn(s, x, y, o) {
    const { rnd } = s;
    const count = Math.round(o.segments);
    const corners = Array.from({ length: count + 1 }, (_, i) => {
      const end = i === 0 || i === count;
      return {
        along: i / count + (end ? 0 : rnd(-0.25, 0.25) / count),
        aside: end ? 0 : (i % 2 ? 1 : -1) * o.zig * rnd(0.5, 1.1),
      };
    });
    const cos = Math.cos(o.dir);
    const sin = Math.sin(o.dir);
    s.add(o.life, (g, k) => {
      const reach = ease.out(clamp(k / 0.18));
      const thin = 1 - ease.in(clamp((k - 0.35) / 0.65));
      if (thin < 0.02) return;
      // One edge down the bolt, then the other edge back up. It tapers to its tip.
      const edge = (side: number) =>
        corners.map((corner) => {
          const half = (o.thick / 2) * (1 - corner.along) * thin * side;
          const far = o.length * corner.along * reach;
          return [x + cos * far - sin * (corner.aside + half), y + sin * far + cos * (corner.aside + half)];
        });
      const path = new Path2D();
      [...edge(1), ...edge(-1).reverse()].forEach(([px, py], i) => (i ? path.lineTo(px, py) : path.moveTo(px, py)));
      path.closePath();
      g.strokeStyle = s.P.accent;
      g.lineWidth = 5 * s.w;
      g.stroke(path);
      s.shape(g, path, { lw: 1.3, off: 2 });
    });
  },
});

export const swirl = defineEffect({
  name: "swirl",
  group: "lines",
  about: "A spiral that draws itself outward and is rubbed out from the middle.",
  params: {
    radius: num(18, 6, 80),
    turns: num(2.5, 1, 6, 0.1),
    thick: num(3, 1, 10, 0.1),
    life: num(0.7, 0.2, 3),
  },
  spawn(s, x, y, o) {
    const turn = s.rnd(TAU);
    s.add(o.life, (g, k) => {
      const head = ease.out(clamp(k / 0.5));
      const tail = ease.in(clamp((k - 0.4) / 0.6));
      if (head - tail < 0.01) return;
      g.strokeStyle = s.P.line;
      g.lineWidth = o.thick * s.w * (1 - tail);
      g.beginPath();
      for (let i = 0; i <= 48; i++) {
        const u = lerp(tail, head, i / 48);
        const a = turn + u * o.turns * TAU;
        g.lineTo(x + Math.cos(a) * o.radius * u, y + Math.sin(a) * o.radius * u);
      }
      g.stroke();
    });
  },
});

export const scribble = defineEffect({
  name: "scribble",
  group: "lines",
  about: "A hand-drawn wavy underline. It draws on, stays a moment and is rubbed out from the start.",
  params: {
    width: num(80, 20, 400),
    wiggle: num(4, 0, 20, 0.5),
    loops: num(3, 1, 10, 0.5),
    thick: num(3, 1, 10, 0.1),
    tint: choice(["accent", "line", "shade"], "accent"),
    life: num(1, 0.3, 4, 0.05),
  },
  spawn(s, x, y, o) {
    const phase = s.rnd(TAU);
    const slope = s.rnd(-3, 3);
    s.add(o.life, (g, k) => {
      const head = ease.out(clamp(k / 0.3));
      const tail = ease.in(clamp((k - 0.75) / 0.25));
      if (head - tail < 0.01) return;
      g.strokeStyle = s.P[o.tint];
      g.lineWidth = o.thick * s.w;
      g.beginPath();
      for (let i = 0; i <= 40; i++) {
        const u = lerp(tail, head, i / 40);
        g.lineTo(
          x + (u - 0.5) * o.width,
          y + Math.sin(u * o.loops * TAU + phase) * o.wiggle * (1 - u * 0.35) + (u - 0.5) * slope,
        );
      }
      g.stroke();
    });
  },
});
