import { angle, bool, choice, defineEffect, num } from "../effect";
import { clamp, ease, TAU } from "../math";

/** Things that fly off: each piece has its own path and leaves by shrinking. */

export const shards = defineEffect({
  name: "shards",
  group: "particles",
  about: "Chips of crystal: long facets with one edge line, tumbling and falling.",
  params: {
    n: num(7, 1, 40, 1),
    speed: num(190, 20, 600),
    size: num(5, 2, 24, 0.5),
    dir: angle(-Math.PI / 2),
    /** The spread around dir. A full turn sends them every way. */
    arc: angle(Math.PI),
    gravity: num(420, 0, 1500, 10),
    life: num(0.75, 0.2, 3),
  },
  spawn(s, x, y, o) {
    const { rnd, P } = s;
    for (let i = 0; i < o.n; i++) {
      const a = o.dir + rnd(-o.arc, o.arc) / 2;
      const v = o.speed * rnd(0.5, 1.15);
      const size = o.size * rnd(0.6, 1.4);
      const spin = rnd(-7, 7);
      const points = [
        [-1.4, 0.1],
        [-0.6, -0.7],
        [1.2, -0.45],
        [1.5, 0.15],
        [0.4, 0.75],
      ].map(([px, py]) => [px * rnd(0.8, 1.2), py * rnd(0.8, 1.2)]);
      s.add(o.life * rnd(0.7, 1), (g, k, t) => {
        const sc = size * (1 - ease.in(clamp((k - 0.6) / 0.4)));
        g.translate(x + Math.cos(a) * v * t, y + Math.sin(a) * v * t + o.gravity * t * t);
        g.rotate(spin * t + a);
        const path = new Path2D();
        points.forEach(([px, py], n) => (n ? path.lineTo(px * sc, py * sc) : path.moveTo(px * sc, py * sc)));
        path.closePath();
        s.shape(g, path, { lw: 1.1, off: sc * 0.45 });
        if (sc <= 2.5) return;
        g.strokeStyle = P.line;
        g.lineWidth = 0.9 * s.w;
        g.beginPath();
        g.moveTo(points[1][0] * sc, points[1][1] * sc);
        g.lineTo(points[4][0] * sc, points[4][1] * sc);
        g.stroke();
      });
    }
  },
});

export const confetti = defineEffect({
  name: "confetti",
  group: "particles",
  about: "Paper pieces thrown up in the palette's colours. They flip and drift as they fall.",
  params: {
    n: num(18, 1, 80, 1),
    speed: num(260, 40, 800),
    size: num(7, 2, 24, 0.5),
    dir: angle(-Math.PI / 2),
    arc: angle(1.4),
    gravity: num(420, 0, 1500, 10),
    life: num(1.5, 0.3, 4, 0.05),
  },
  spawn(s, x, y, o) {
    const { rnd, P } = s;
    const tints = [P.accent, P.shade, P.fill, P.line];
    const drag = 2.4;
    for (let i = 0; i < o.n; i++) {
      const a = o.dir + rnd(-o.arc, o.arc) / 2;
      const v = o.speed * rnd(0.45, 1.1);
      const wide = o.size * rnd(0.7, 1.3);
      const tall = wide * rnd(0.45, 0.75);
      const spin = rnd(-6, 6);
      const flip = rnd(5, 11);
      const phase = rnd(TAU);
      const sway = rnd(4, 10);
      const tint = rnd.pick(tints);
      s.add(o.life * rnd(0.75, 1), (g, k, t) => {
        // Drag: thrown out fast, then left to drift.
        const far = (1 - Math.exp(-drag * t)) / drag;
        const sc = 1 - ease.in(clamp((k - 0.75) / 0.25));
        g.translate(
          x + Math.cos(a) * v * far + Math.sin(t * 3 + phase) * sway * clamp(t * 2),
          y + Math.sin(a) * v * far + o.gravity * 0.25 * t * t,
        );
        g.rotate(spin * t + phase);
        g.scale(sc, sc * Math.cos(t * flip + phase));
        g.fillStyle = tint;
        g.fillRect(-wide / 2, -tall / 2, wide, tall);
        g.strokeStyle = P.line;
        g.lineWidth = s.w;
        g.strokeRect(-wide / 2, -tall / 2, wide, tall);
      });
    }
  },
});

/** Each shape is drawn at the size asked for, so its outline keeps its weight. */
const shapes = {
  star(r: number) {
    const path = new Path2D();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i / 10) * TAU;
      const reach = i % 2 ? r * 0.46 : r;
      if (i) path.lineTo(Math.cos(a) * reach, Math.sin(a) * reach);
      else path.moveTo(Math.cos(a) * reach, Math.sin(a) * reach);
    }
    path.closePath();
    return path;
  },
  heart(r: number) {
    const path = new Path2D();
    path.moveTo(0, r * 0.9);
    path.bezierCurveTo(-r * 1.5, -r * 0.1, -r * 0.7, -r * 1.15, 0, -r * 0.35);
    path.bezierCurveTo(r * 0.7, -r * 1.15, r * 1.5, -r * 0.1, 0, r * 0.9);
    path.closePath();
    return path;
  },
  diamond(r: number) {
    const path = new Path2D();
    path.moveTo(0, -r * 1.2);
    path.lineTo(r * 0.75, 0);
    path.lineTo(0, r * 1.2);
    path.lineTo(-r * 0.75, 0);
    path.closePath();
    return path;
  },
  dot(r: number) {
    const path = new Path2D();
    path.arc(0, 0, r * 0.8, 0, TAU);
    return path;
  },
};

export const scatter = defineEffect({
  name: "scatter",
  group: "particles",
  about: "Small shaded shapes that pop out and drift: stars, hearts, diamonds or dots.",
  params: {
    shape: choice(["star", "heart", "diamond", "dot"], "star"),
    tint: choice(["fill", "accent", "shade"], "fill"),
    n: num(8, 1, 40, 1),
    speed: num(170, 20, 600),
    size: num(8, 2, 40, 0.5),
    dir: angle(-Math.PI / 2),
    arc: angle(TAU),
    /** Negative makes them float up. */
    gravity: num(160, -400, 1200, 10),
    spin: num(3, 0, 12, 0.1),
    life: num(0.9, 0.2, 3, 0.05),
  },
  spawn(s, x, y, o) {
    const { rnd, P } = s;
    for (let i = 0; i < o.n; i++) {
      const a = o.dir + rnd(-o.arc, o.arc) / 2;
      const v = o.speed * rnd(0.5, 1.15);
      const size = o.size * rnd(0.6, 1.3);
      const spin = rnd(-o.spin, o.spin);
      s.add(o.life * rnd(0.7, 1), (g, k, t) => {
        const far = (1 - Math.exp(-3 * t)) / 3;
        const sc = size * ease.back(clamp(t / 0.18)) * (1 - ease.in(clamp((k - 0.6) / 0.4)));
        if (sc < 0.4) return;
        g.translate(x + Math.cos(a) * v * far, y + Math.sin(a) * v * far + o.gravity * 0.5 * t * t);
        g.rotate(spin * t);
        s.shape(g, shapes[o.shape](sc), { lw: 1.2, off: sc * 0.3, fill: P[o.tint] });
      });
    }
  },
});

export const drops = defineEffect({
  name: "drops",
  group: "particles",
  about: "Teardrops thrown from a point, each pointed back the way it came.",
  params: {
    n: num(7, 1, 40, 1),
    speed: num(160, 20, 600),
    size: num(3, 1, 16, 0.5),
    dir: angle(-Math.PI / 2),
    arc: angle(2.2),
    gravity: num(520, 0, 1500, 10),
    life: num(0.7, 0.2, 3),
  },
  spawn(s, x, y, o) {
    const { rnd } = s;
    for (let i = 0; i < o.n; i++) {
      const a = o.dir + rnd(-o.arc, o.arc) / 2;
      const v = o.speed * rnd(0.6, 1.3);
      const size = o.size * rnd(0.65, 1.3);
      s.add(o.life * rnd(0.8, 1.15), (g, k, t) => {
        const r = size * (1 - ease.in(clamp((k - 0.6) / 0.4)));
        if (r <= 0.5) return;
        g.translate(x + Math.cos(a) * v * t, y + Math.sin(a) * v * t + o.gravity * t * t);
        g.rotate(Math.atan2(Math.sin(a) * v + 2 * o.gravity * t, Math.cos(a) * v));
        const path = new Path2D();
        path.moveTo(-r * 2.6, 0);
        path.quadraticCurveTo(-r * 0.6, -r * 1.05, r * 0.5, -r * 0.9);
        path.arc(r * 0.4, 0, r * 0.95, -1.4, 1.4);
        path.quadraticCurveTo(-r * 0.6, r * 1.05, -r * 2.6, 0);
        s.shape(g, path, { lw: 1, off: r * 0.5 });
      });
    }
  },
});

export const splash = defineEffect({
  name: "splash",
  group: "particles",
  about: "A splash crown: tongues of water rise out of a line and fall back, with foam on their tips.",
  params: {
    width: num(34, 10, 200),
    height: num(26, 6, 160),
    tongues: num(7, 3, 15, 1),
    drops: bool(true),
    life: num(0.7, 0.2, 3),
  },
  spawn(s, x, y, o) {
    const { rnd, P } = s;
    const count = Math.round(o.tongues);
    const tongues = Array.from({ length: count }, (_, i) => {
      const across = i / (count - 1) - 0.5;
      return {
        across,
        tall: o.height * rnd(0.55, 1.1) * (1 - Math.abs(across) * 0.7),
        lean: rnd(-0.4, 0.4),
        wait: rnd(0, 0.14),
      };
    });
    s.add(o.life, (g, k) => {
      const path = new Path2D();
      const tips: [number, number, number][] = [];
      const half = (o.width / count) * 0.62;
      path.moveTo(x - o.width * 0.62, y);
      for (const tongue of tongues) {
        const kk = clamp((k - tongue.wait) / 0.8);
        const up = Math.sin(kk * Math.PI) * tongue.tall * (1 - kk * 0.25);
        const base = x + tongue.across * o.width;
        const tip = base + (tongue.across * 1.6 + tongue.lean) * up * 0.5;
        tips.push([tip, y - up, up]);
        path.quadraticCurveTo(base - half, y - up * 0.25, tip, y - up);
        path.quadraticCurveTo(base + half * 0.5, y - up * 0.3, base + half, y);
      }
      path.lineTo(x + o.width * 0.62, y);
      path.closePath();
      g.lineWidth = 2.8 * s.w;
      g.strokeStyle = P.line;
      g.stroke(path);
      g.fillStyle = P.shade;
      g.fill(path);
      g.clip(path);
      g.fillStyle = P.fill;
      for (const [tx, ty, up] of tips) {
        if (up <= 4) continue;
        g.beginPath();
        g.ellipse(tx, ty + up * 0.2, up * 0.2 + 1.4, up * 0.34, 0, 0, TAU);
        g.fill();
      }
    });
    if (o.drops) {
      drops.spawn(s, x, y - 6, {
        n: count,
        speed: o.height * 6,
        size: 3,
        dir: -Math.PI / 2,
        arc: 2.2,
        gravity: 520,
        life: o.life,
      });
    }
  },
});

export const bubbles = defineEffect({
  name: "bubbles",
  group: "particles",
  about: "Bubbles that rise, sway and pop with a few short lines.",
  params: {
    n: num(6, 1, 30, 1),
    size: num(8, 2, 30, 0.5),
    /** Pixels a second. */
    rise: num(70, 10, 300),
    spread: num(30, 0, 150),
    life: num(1.2, 0.3, 4, 0.05),
  },
  spawn(s, x, y, o) {
    const { rnd, P } = s;
    for (let i = 0; i < o.n; i++) {
      const aside = rnd(-o.spread, o.spread);
      const size = o.size * rnd(0.5, 1.2);
      const v = o.rise * rnd(0.7, 1.3);
      const phase = rnd(TAU);
      const sway = rnd(3, 8);
      s.later(rnd(0, 300), () =>
        s.add(o.life * rnd(0.75, 1), (g, k, t) => {
          const px = x + aside + Math.sin(t * 4 + phase) * sway;
          const py = y - v * t;
          g.strokeStyle = P.line;
          if (k < 0.86) {
            const r = size * ease.back(clamp(t / 0.2));
            g.beginPath();
            g.arc(px, py, r, 0, TAU);
            g.fillStyle = P.fill;
            g.fill();
            g.lineWidth = 1.5 * s.w;
            g.stroke();
            if (r <= 3) return;
            g.strokeStyle = P.shade;
            g.lineWidth = 1.6 * s.w;
            g.beginPath();
            g.arc(px, py, r * 0.6, -2.6, -1.5);
            g.stroke();
            return;
          }
          // The pop: the bubble is gone and six short lines fly off where its edge was.
          const kk = (k - 0.86) / 0.14;
          g.lineWidth = 1.6 * s.w * (1 - kk);
          g.beginPath();
          for (let n = 0; n < 6; n++) {
            const a = phase + (n / 6) * TAU;
            g.moveTo(px + Math.cos(a) * size * (1 + kk * 0.7), py + Math.sin(a) * size * (1 + kk * 0.7));
            g.lineTo(px + Math.cos(a) * size * (1.35 + kk), py + Math.sin(a) * size * (1.35 + kk));
          }
          g.stroke();
        }),
      );
    }
  },
});
