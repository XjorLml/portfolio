import { choice, defineEffect, num } from "../effect";
import { clamp, ease, lerp, TAU } from "../math";

/** The hit itself: what goes off at the moment something lands. */

export const burst = defineEffect({
  name: "burst",
  group: "impact",
  about: "A spiky star with needles behind it. Choose how it leaves: it fills out, thins to spokes, or shrinks.",
  params: {
    radius: num(44, 10, 200),
    spikes: num(13, 4, 32, 1),
    needles: num(8, 0, 24, 1),
    /** How uneven the points are. */
    jitter: num(0.2, 0, 0.5),
    /** How deep the valleys between the points are: lower is spikier. */
    depth: num(0.42, 0.15, 0.9),
    leave: choice(["fill", "thin", "shrink"], "fill"),
    life: num(0.34, 0.1, 2),
  },
  spawn(s, x, y, o) {
    const { rnd, P } = s;
    const radii = Array.from({ length: Math.round(o.spikes) * 2 }, (_, i) =>
      i % 2 ? o.depth * rnd(1 - o.jitter, 1 + o.jitter) : rnd(1 - o.jitter * 1.25, 1 + o.jitter * 0.75),
    );
    const turn = rnd(TAU);
    const pins = Array.from({ length: Math.round(o.needles) }, (_, i) => ({
      a: (i / o.needles) * TAU + rnd(0.5),
      reach: rnd(1.25, 1.75),
      half: rnd(0.03, 0.055),
    }));
    const star = (R: number, twist: number, valley: number) => {
      const path = new Path2D();
      radii.forEach((m, i) => {
        const a = turn + twist + (i / radii.length) * TAU;
        const r = R * (i % 2 ? m * valley : m);
        if (i) path.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
        else path.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
      });
      path.closePath();
      return path;
    };

    s.add(o.life, (g, k) => {
      const going = ease.in(clamp((k - 0.35) / 0.65));
      const R = o.radius * ease.out(clamp(k / 0.3)) * (o.leave === "shrink" ? 1 - going : 1);
      const valley = o.leave === "fill" ? 1 + going * 1.3 : o.leave === "thin" ? 1 - going : 1;
      const from = R * 0.6 * Math.min(1.9, 1 + going * 1.3);

      g.fillStyle = P.accent;
      g.beginPath();
      for (const pin of pins) {
        const to = R * pin.reach;
        if (to <= from) continue;
        g.moveTo(x + Math.cos(pin.a - pin.half) * from, y + Math.sin(pin.a - pin.half) * from);
        g.lineTo(x + Math.cos(pin.a) * to, y + Math.sin(pin.a) * to);
        g.lineTo(x + Math.cos(pin.a + pin.half) * from, y + Math.sin(pin.a + pin.half) * from);
      }
      g.fill();

      if (R < 0.5) return;
      const back = star(R * 1.16, 0.19, valley);
      g.fillStyle = P.shade;
      g.fill(back);
      g.strokeStyle = P.line;
      g.lineWidth = 1.2 * s.w;
      g.stroke(back);
      s.shape(g, star(R * 0.84, 0, valley), { lw: 1.4, off: 3 });
    });
  },
});

export const shockwave = defineEffect({
  name: "shockwave",
  group: "impact",
  about: "Rings that spread from a point and thin away. Flat for a ring on the ground, round for a ripple.",
  params: {
    radius: num(40, 8, 240),
    /** Height against width: 1 is a circle. */
    flat: num(0.3, 0.1, 1),
    rings: num(1, 1, 4, 1),
    thick: num(5, 1, 16, 0.5),
    life: num(0.5, 0.1, 2),
  },
  spawn(s, x, y, o) {
    for (let i = 0; i < o.rings; i++) {
      const r = o.radius * (1 - i * 0.24);
      s.later(i * 90, () =>
        s.add(o.life, (g, k) => {
          const grow = 0.3 + ease.out(k);
          const width = o.thick * s.w * (1 - k);
          g.beginPath();
          g.ellipse(x, y, r * grow, r * o.flat * grow, 0, 0, TAU);
          g.strokeStyle = s.P.line;
          g.lineWidth = width + 2.4 * s.w;
          g.stroke();
          if (width <= 0.3) return;
          g.strokeStyle = s.P.fill;
          g.lineWidth = width;
          g.stroke();
        }),
      );
    }
  },
});

export const tone = defineEffect({
  name: "tone",
  group: "impact",
  about: "A disc of screentone dots, the way manga prints a flash. The outer dots go first.",
  params: {
    radius: num(56, 10, 200),
    /** The distance between dots. */
    pitch: num(7, 3, 20, 0.5),
    tint: choice(["shade", "accent", "line"], "shade"),
    life: num(0.5, 0.1, 2),
  },
  spawn(s, x, y, o) {
    s.add(o.life, (g, k) => {
      const R = o.radius * ease.out(clamp(k / 0.25));
      if (R < 1) return;
      const going = ease.in(clamp((k - 0.3) / 0.7));
      const reach = Math.ceil(R / o.pitch) + 1;
      g.fillStyle = s.P[o.tint];
      g.beginPath();
      for (let row = -reach; row <= reach; row++) {
        for (let col = -reach; col <= reach; col++) {
          const px = (col + (row & 1) * 0.5) * o.pitch;
          const py = row * o.pitch * 0.866;
          const far = Math.hypot(px, py) / R;
          if (far > 1) continue;
          const r = o.pitch * 0.48 * (1 - far * 0.55) * clamp(1 - going * (1 + far * 1.5));
          if (r < 0.25) continue;
          g.moveTo(x + px + r, y + py);
          g.arc(x + px, y + py, r, 0, TAU);
        }
      }
      g.fill();
    });
  },
});

export const focus = defineEffect({
  name: "focus",
  group: "impact",
  about: "Focus lines: wedges shoot in from all round toward a point, then thin away.",
  params: {
    radius: num(130, 30, 400),
    /** How much of the middle stays clear. */
    hole: num(0.42, 0.1, 0.9),
    lines: num(30, 6, 80, 1),
    thick: num(0.045, 0.01, 0.15, 0.005),
    life: num(0.55, 0.1, 2),
  },
  spawn(s, x, y, o) {
    const { rnd } = s;
    const rays = Array.from({ length: Math.round(o.lines) }, (_, i) => ({
      a: ((i + rnd(-0.35, 0.35)) / o.lines) * TAU,
      tip: Math.min(0.98, o.hole * rnd(0.8, 1.45)),
      half: o.thick * rnd(0.5, 1.4),
      wait: rnd(0, 0.2),
    }));
    s.add(o.life, (g, k) => {
      g.fillStyle = s.P.line;
      g.beginPath();
      for (const ray of rays) {
        const kk = clamp((k - ray.wait) / (1 - ray.wait));
        if (kk <= 0) continue;
        const tip = o.radius * lerp(1, ray.tip, ease.out(clamp(kk / 0.3)));
        const half = ray.half * (1 - ease.in(clamp((kk - 0.45) / 0.55)));
        if (half < 0.002) continue;
        g.moveTo(x + Math.cos(ray.a - half) * o.radius, y + Math.sin(ray.a - half) * o.radius);
        g.lineTo(x + Math.cos(ray.a) * tip, y + Math.sin(ray.a) * tip);
        g.lineTo(x + Math.cos(ray.a + half) * o.radius, y + Math.sin(ray.a + half) * o.radius);
        g.closePath();
      }
      g.fill();
    });
  },
});

export const cross = defineEffect({
  name: "cross",
  group: "impact",
  about: "A hit mark: pointed arms shoot out from one spot and their tails catch up.",
  params: {
    size: num(26, 6, 120),
    arms: num(4, 2, 12, 1),
    thick: num(0.22, 0.05, 0.6),
    life: num(0.36, 0.1, 2),
  },
  spawn(s, x, y, o) {
    const turn = Math.PI / 4 + s.rnd(-0.3, 0.3);
    s.add(o.life, (g, k) => {
      const head = ease.out(clamp(k / 0.4));
      const tail = ease.in(clamp((k - 0.3) / 0.7));
      if (head - tail < 0.02) return;
      const from = o.size * tail;
      const to = o.size * head;
      const mid = lerp(from, to, 0.35);
      const half = o.size * o.thick * (head - tail);
      const path = new Path2D();
      for (let i = 0; i < o.arms; i++) {
        const a = turn + (i / o.arms) * TAU;
        const cos = Math.cos(a);
        const sin = Math.sin(a);
        path.moveTo(x + cos * from, y + sin * from);
        path.lineTo(x + cos * mid - sin * half, y + sin * mid + cos * half);
        path.lineTo(x + cos * to, y + sin * to);
        path.lineTo(x + cos * mid + sin * half, y + sin * mid - cos * half);
        path.closePath();
      }
      g.fillStyle = s.P.accent;
      g.fill(path);
      g.strokeStyle = s.P.line;
      g.lineWidth = 1.2 * s.w;
      g.stroke(path);
    });
  },
});

export const rays = defineEffect({
  name: "rays",
  group: "impact",
  about: "Short strokes that fly out in a circle: the small pop around something that just changed.",
  params: {
    n: num(8, 3, 24, 1),
    /** How far from the point the strokes start. */
    gap: num(10, 0, 80),
    length: num(12, 3, 80),
    thick: num(2.6, 0.5, 10, 0.1),
    life: num(0.36, 0.1, 2),
  },
  spawn(s, x, y, o) {
    const turn = s.rnd(TAU);
    s.add(o.life, (g, k) => {
      const head = ease.out(clamp(k / 0.5));
      const tail = ease.in(clamp((k - 0.3) / 0.7));
      const from = o.gap + o.length * 1.4 * tail;
      const to = o.gap + o.length * 1.4 * head;
      if (to - from < 0.5) return;
      g.strokeStyle = s.P.line;
      g.lineWidth = o.thick * s.w * (1 - tail);
      g.beginPath();
      for (let i = 0; i < o.n; i++) {
        const a = turn + (i / o.n) * TAU;
        g.moveTo(x + Math.cos(a) * from, y + Math.sin(a) * from);
        g.lineTo(x + Math.cos(a) * to, y + Math.sin(a) * to);
      }
      g.stroke();
    });
  },
});
