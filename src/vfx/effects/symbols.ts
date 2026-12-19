import { angle, bool, choice, defineEffect, num, text } from "../effect";
import type { Stage } from "../engine";
import { clamp, ease, Spring, TAU } from "../math";

/** Manga symbols: a sound-effect word, and the marks drawn beside a character. */

type Look = "solid" | "hollow" | "dots";

/** A font word is painted once, at this size, so a word on screen costs one drawImage a frame. */
const PAINTED = 120;

type Painted = { canvas: HTMLCanvasElement; /** The height of the letters on the canvas. */ tall: number };

/** Screentone letters: dots in the edge colour on the paper colour. */
function dots(g: CanvasRenderingContext2D, paper: string, edge: string): CanvasPattern | null {
  const tile = document.createElement("canvas");
  tile.width = 22;
  tile.height = 44;
  const t = tile.getContext("2d")!;
  t.fillStyle = paper;
  t.fillRect(0, 0, 22, 44);
  t.fillStyle = edge;
  t.beginPath();
  for (const [px, py] of [
    [0, 0],
    [22, 0],
    [0, 44],
    [22, 44],
    [11, 22],
  ]) {
    t.moveTo(px + 5.2, py);
    t.arc(px, py, 5.2, 0, TAU);
  }
  t.fill();
  return g.createPattern(tile, "repeat");
}

/**
 * Paints a word once per look and colour: an edge all round it, then the
 * letters on top. A name in stage.lettering is drawn from its traced path;
 * anything else is set in the font.
 */
function paint(s: Stage, word: string, font: string, look: Look, slant: boolean): Painted {
  const fill = look === "solid" ? s.P.ink : s.P.paper;
  const edge = look === "solid" ? s.P.paper : s.P.ink;
  const traced = s.lettering.get(word);
  const key = ["word", word, traced ? "traced" : `${font}|${slant}`, look, fill, edge, s.P.paper].join("|");
  const had = s.cache.get(key) as Painted | undefined;
  if (had) return had;

  const canvas = document.createElement("canvas");
  let g = canvas.getContext("2d")!;
  let made: Painted;
  // The letters are drawn twice with the same call: once fat in the edge colour, once on top.
  let letters: (stroke: boolean) => void;

  if (traced) {
    const pad = 24;
    const path = new Path2D(traced.path);
    canvas.width = traced.w + pad * 2;
    canvas.height = traced.h + pad * 2;
    g = canvas.getContext("2d")!;
    g.translate(pad, pad);
    g.lineWidth = traced.w * 0.07;
    letters = (stroke) => (stroke ? g.stroke(path) : g.fill(path));
    made = { canvas, tall: traced.h };
  } else {
    const face = `${slant ? "italic " : ""}900 ${PAINTED}px ${font}`;
    const edgeWidth = PAINTED * 0.09;
    const pad = edgeWidth * 2 + PAINTED * 0.2;
    g.font = face;
    const size = g.measureText(word);
    const left = size.actualBoundingBoxLeft;
    const up = size.actualBoundingBoxAscent;
    canvas.width = Math.ceil(left + size.actualBoundingBoxRight + pad * 2);
    canvas.height = Math.ceil(up + size.actualBoundingBoxDescent + pad * 2);
    // Setting the size cleared the canvas and its settings.
    g = canvas.getContext("2d")!;
    g.font = face;
    g.lineWidth = edgeWidth * 2;
    letters = (stroke) => (stroke ? g.strokeText(word, pad + left, pad + up) : g.fillText(word, pad + left, pad + up));
    made = { canvas, tall: PAINTED };
  }

  g.lineJoin = "round";
  g.strokeStyle = g.fillStyle = edge;
  letters(true);
  letters(false);
  g.fillStyle = (look === "dots" ? dots(g, s.P.paper, edge) : null) ?? fill;
  letters(false);
  s.cache.set(key, made);
  return made;
}

export const word = defineEffect({
  name: "word",
  group: "symbols",
  about: "A sound-effect word in any font, or a traced drawing of one. It lands a size too big, shakes and shrinks away.",
  params: {
    /** The word to set in the font, or the name of a traced word in vfx.lettering. */
    text: text("ドン!"),
    /** The height of the letters, in pixels. */
    size: num(64, 12, 240),
    /** A CSS font family. The weight is always the heaviest the font has. A traced word ignores this and slant. */
    font: text("system-ui, sans-serif"),
    /** solid: ink letters with a paper edge. hollow: paper letters with an ink edge. dots: screentone letters. */
    look: choice(["solid", "hollow", "dots"], "solid"),
    slant: bool(true),
    tilt: angle(-0.14),
    shake: num(0.8, 0, 4, 0.1),
    life: num(0.95, 0.2, 4, 0.05),
  },
  spawn(s, x, y, o) {
    if (!o.text) return;
    const { canvas, tall } = paint(s, o.text, o.font, o.look, o.slant);
    const land = new Spring(0.2, 520, 17);
    land.to = 1;
    s.add(o.life, (g, k, t, dt) => {
      const sc = (land.step(dt) * (1 - ease.in(clamp((k - 0.86) / 0.14))) * o.size) / tall;
      g.translate(x + Math.sin(t * 31) * o.shake, y + Math.cos(t * 27) * o.shake);
      g.rotate(o.tilt + Math.sin(t * 6) * 0.03);
      g.drawImage(canvas, (-canvas.width / 2) * sc, (-canvas.height / 2) * sc, canvas.width * sc, canvas.height * sc);
    });
  },
});

export const anger = defineEffect({
  name: "anger",
  group: "symbols",
  about: "The anger mark: four curved strokes that pop in, throb and shrink away.",
  params: {
    size: num(20, 6, 80),
    thick: num(3.5, 1, 12, 0.1),
    /** How many times it throbs. */
    beats: num(2, 0, 6, 1),
    life: num(0.9, 0.2, 3),
  },
  spawn(s, x, y, o) {
    s.add(o.life, (g, k, t) => {
      const sc =
        ease.back(clamp(t / 0.16)) * (1 - ease.in(clamp((k - 0.8) / 0.2))) * (1 + 0.12 * Math.sin(k * o.beats * TAU));
      if (sc < 0.05) return;
      g.translate(x, y);
      g.scale(sc, sc);
      const path = new Path2D();
      for (let i = 0; i < 4; i++) {
        // Each stroke is a short arc centred out on a diagonal, bulging toward the middle.
        // The four never touch: the gaps between them are what make it the mark.
        const a = Math.PI / 4 + (i * Math.PI) / 2;
        const cx = Math.cos(a) * o.size * 1.35;
        const cy = Math.sin(a) * o.size * 1.35;
        const facing = a + Math.PI;
        path.moveTo(cx + Math.cos(facing - 0.5) * o.size * 0.75, cy + Math.sin(facing - 0.5) * o.size * 0.75);
        path.arc(cx, cy, o.size * 0.75, facing - 0.5, facing + 0.5);
      }
      g.strokeStyle = s.P.line;
      g.lineWidth = (o.thick + 2.4) * s.w;
      g.stroke(path);
      g.strokeStyle = s.P.accent;
      g.lineWidth = o.thick * s.w;
      g.stroke(path);
    });
  },
});
