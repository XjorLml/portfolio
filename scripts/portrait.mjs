/**
 * Draws the hero's portrait from a photo and writes public/profile.jpg, the
 * file the hero shows. Four styles:
 *
 *   sketch (the default)  "Sketchy and chaotic": a rough key-animation
 *                         sketch. Every line is drawn three times and never
 *                         in quite the same place, tone is scribbled
 *                         hatching, the colour misses its outline, and focus
 *                         lines, brush strokes, scribbles and ink spatter
 *                         fill the space behind.
 *   anime                 "Realistic anime": the photo's own colours,
 *                         smoothed into soft two-tone shading with thin
 *                         lines, glossy hair and a soft glowing backdrop.
 *   chibi                 "Chibi": the head enlarged and widened, the eyes
 *                         enlarged, the body shrunk, then drawn as a flat
 *                         sticker with a thick outline and a white border.
 *   araki                 Flat colour, solid inked shadows, hatching, one
 *                         clean outline and a ruled sunburst. (--style=ink
 *                         is its old name and still works.)
 *
 *   photo                 The photo itself, cropped like the drawings and
 *                         saved at their size. Nothing is drawn. It is not
 *                         one of the four, so --all leaves it out.
 *
 *   pnpm portrait                     from docs/portrait/source.jpg
 *   pnpm portrait path/to/photo       from another photo
 *   pnpm portrait --style=chibi       another style
 *   pnpm portrait --out=some/file.jpg write somewhere else, to compare
 *   pnpm portrait --all               all four, to docs/portrait/<style>.jpg,
 *                                     which the design reference shows
 *
 * The source photo stays on this computer: docs/portrait/source.jpg is in
 * .gitignore. The numbers in `look` were tuned for that photo, a studio
 * portrait on a blue backdrop. Another photo will need its own crop, its own
 * face positions, and probably its own thresholds.
 *
 * It uses sharp, the image library Next.js already installs.
 */
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const option = (name) => args.find((a) => a.startsWith(`--${name}=`))?.split("=")[1];
const source = resolve(args.find((a) => !a.startsWith("--")) ?? join(root, "docs", "portrait", "source.jpg"));
const out = resolve(option("out") ?? join(root, "public", "profile.jpg"));
const STYLES = ["sketch", "anime", "chibi", "araki"];
const asked = option("style") ?? "sketch";
const style = asked === "ink" ? "araki" : asked;

if (style !== "photo" && !STYLES.includes(style)) {
  console.error(`No style called "${asked}". Use one of: ${STYLES.join(", ")}, photo.`);
  process.exit(1);
}

if (!existsSync(source)) {
  console.error(`No photo at ${source}. Pass a path: pnpm portrait path/to/photo`);
  process.exit(1);
}

// --all: one run of this script for each style, into the folder the design reference reads.
if (args.includes("--all")) {
  for (const each of STYLES) {
    const to = join(root, "docs", "portrait", `${each}.jpg`);
    const run = spawnSync(process.execPath, [fileURLToPath(import.meta.url), source, `--style=${each}`, `--out=${to}`], { stdio: "inherit" });
    if (run.status !== 0) process.exit(run.status ?? 1);
  }
  process.exit(0);
}

// sharp belongs to Next.js, not to this project, so it is found through Next.
const nextRequire = createRequire(createRequire(import.meta.url).resolve("next/package.json"));
const sharp = nextRequire("sharp");

const look = {
  crop: { left: 550, top: 80, width: 2000, height: 2500 }, // head and shoulders, 4:5, in the photo's own pixels
  width: 1280, // drawn at twice the saved size, so the edges come out smooth
  height: 1600,
  backdrop: 0.034, // bluer than this (blue minus red) is the studio backdrop
  gap: 9, // an opening narrower than this does not let the backdrop in (the shirt collar)
  ink: { level: 0.4, pull: 22, edge: 14, width: 2.4 }, // what turns to ink: darker than `level`, and lines where tone changes
  speck: 260, // ink marks smaller than this are dropped (stubble, moles)
  shade: 0.5, // skin darker than this is a flat shadow
  hatch: { every: 24, line: 4, inside: 0.07 }, // hatching across the deeper part of that shadow
  shine: 0.22, // hair this much brighter than the hair around it gets a highlight
  fold: 0.055, // the same for the suit's lapels and folds
  suitTop: 0.5, // the suit starts this far down
  lips: [0.4, 0.475, 0.62, 0.545], // where the lips are: left, top, right, bottom
  rays: 30, // the araki style's sunburst
  centre: [0.5, 0.4], // where the head is: the sunburst and the focus lines start behind it
  sketch: {
    seed: 7, // another number gives another drawing of the same photo
    wobble: [3, 7, 11, 6], // how far each pass of the pencil strays, in pixels: the three line passes, then the hatching
    line: 0.0165, // a change of tone sharper than this gets a line
    lineSpeck: 90, // line marks smaller than this are dropped
    features: 0.3, // inside the face, darker than this is solid ink: brows, eyes, nostrils
    slip: [9, 7], // how far the colour sits from its outline
    focus: { count: 190, keep: 0.78, inner: [0.46, 0.9] }, // focus lines: how many, how many are drawn, where they stop
    spatter: 190, // ink dots
  },
  anime: {
    pale: 0.3, // how far the skin is lightened toward white
    shade: 0.53, // skin darker than this is in shadow
    edge: 0.035, // how soft the edge of that shadow is
    real: 0.4, // how much of the photo's own colour shows through the flat shading
    features: 0.3, // inside the face, darker than this is drawn dark: brows, lashes, pupils
    bokeh: 16, // soft discs of light in the backdrop
  },
  chibi: {
    // Where things are in the photo's own pixels.
    chin: [1556, 1525],
    crown: 305, // the top of the hair
    eyes: [[1401, 964], [1736, 952]],
    nose: [1578, 1160],
    mouth: [1560, 1345],
    headCentre: [1503, 915],
    headHalf: [475, 610], // half the head's width and height, hair and ears included
    // The new proportions, in drawing pixels for each photo pixel.
    head: [0.84, 0.76], // wider than it is tall
    body: 0.28,
    shoulders: [1480, 1700], // this point of the photo, at the base of the neck, is tucked up under the chin
    neck: 8, // how far under, in drawing pixels
    left: 360, // left of this the backdrop is too dim to tell from the jacket, so the body stops here
    chinAt: [0.52, 0.641], // where the chin lands in the drawing
    blend: 1.12, // how far outside the head the change from head size to body size is spread
    eye: { reach: 125, grow: 1.4 }, // each eye is enlarged inside this radius
    lowerFace: { reach: 185, grow: 0.77 }, // the nose and mouth are shrunk together
    lipsHalf: [100, 46], // half the width and height of the box the lips are looked for in
    speck: 900, // the head is bigger, so the marks to drop are bigger too
    lessShade: 0.08, // fewer shadow shapes than the araki style
  },
};

// The site's colours (src/app/globals.css, the light theme).
const INK = [0x1d, 0x1a, 0x4a];
const VIOLET = [0x5a, 0x4f, 0xd8];
const PRI = [0x8f, 0x8d, 0xf7];
const SOFT = [0xb8, 0xb3, 0xff];
const WHITE = [0xff, 0xff, 0xff];
const SHIRT = [0x3d, 0x37, 0xa0];

const W = look.width;
const H = look.height;
const N = W * H;

/** One box blur, across then down. */
function box(src, r, tmp, dst) {
  const k = 1 / (r + r + 1);
  for (let y = 0; y < H; y++) {
    const row = y * W;
    let sum = 0;
    for (let j = -r; j <= r; j++) sum += src[row + Math.min(W - 1, Math.max(0, j))];
    for (let x = 0; x < W; x++) {
      tmp[row + x] = sum * k;
      sum += src[row + Math.min(W - 1, x + r + 1)] - src[row + Math.max(0, x - r)];
    }
  }
  for (let x = 0; x < W; x++) {
    let sum = 0;
    for (let j = -r; j <= r; j++) sum += tmp[x + Math.min(H - 1, Math.max(0, j)) * W];
    for (let y = 0; y < H; y++) {
      dst[x + y * W] = sum * k;
      sum += tmp[x + Math.min(H - 1, y + r + 1) * W] - tmp[x + Math.max(0, y - r) * W];
    }
  }
}

/** Three box blurs come close to a Gaussian blur of this sigma. */
function blur(src, sigma) {
  const r = Math.max(1, Math.round(Math.sqrt(sigma * sigma * 4 + 1) / 2 - 0.5));
  const a = new Float32Array(N);
  const b = new Float32Array(N);
  const tmp = new Float32Array(N);
  box(src, r, tmp, a);
  box(a, r, tmp, b);
  box(b, r, tmp, a);
  return a;
}

/** Clears every connected mark smaller than `smallest` pixels from a map. */
function dropSpecks(map, smallest) {
  const seen = new Uint8Array(N);
  const mark = new Int32Array(N);
  for (let start = 0; start < N; start++) {
    if (seen[start] || map[start] <= 0.5) continue;
    let count = 0;
    let next = 0;
    mark[count++] = start;
    seen[start] = 1;
    while (next < count) {
      const i = mark[next++];
      const x = i % W;
      for (const j of [x > 0 ? i - 1 : -1, x < W - 1 ? i + 1 : -1, i - W, i + W]) {
        if (j >= 0 && j < N && !seen[j] && map[j] > 0.5) {
          seen[j] = 1;
          mark[count++] = j;
        }
      }
    }
    if (count < smallest) for (let k = 0; k < count; k++) map[mark[k]] = 0;
  }
}

/** The same uneven number for the same ray, so the sunburst never changes. */
const uneven = (n) => {
  const s = Math.sin(n * 127.1) * 43758.5453;
  return s - Math.floor(s);
};

const smoothstep = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

/** The photo, cropped to the head and shoulders. */
async function loadCrop() {
  const { data } = await sharp(source)
    .rotate()
    .extract(look.crop)
    .resize(W, H, { kernel: "lanczos3" })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  return data;
}

/** Where a point of the photo lands in the chibi drawing, if it is on the head. */
const chibiPlace = ([px, py]) => {
  const c = look.chibi;
  return [c.chinAt[0] * W + (px - c.chin[0]) * c.head[0], c.chinAt[1] * H + (py - c.chin[1]) * c.head[1]];
};

/** The same for a point on the lower face, which is also drawn smaller, toward its middle. */
const chibiLowerPlace = (point) => {
  const c = look.chibi;
  const middle = chibiPlace([(c.nose[0] + c.mouth[0]) / 2, (c.nose[1] + c.mouth[1]) / 2]);
  const was = chibiPlace(point);
  const before = Math.hypot(was[0] - middle[0], was[1] - middle[1]) || 1;
  let after = before;
  for (let k = 0; k < 20; k++) {
    const d = after / c.lowerFace.reach;
    after = before / (1 / c.lowerFace.grow + (1 - 1 / c.lowerFace.grow) * d * d);
  }
  return [middle[0] + ((was[0] - middle[0]) * after) / before, middle[1] + ((was[1] - middle[1]) * after) / before];
};

/**
 * The photo with chibi proportions. Every pixel of the drawing looks up
 * where it comes from in the photo: the head is scaled up about the chin
 * and widened, everything else is scaled down and tucked up under the chin
 * so the neck all but disappears, and the two blend just outside the head. Before that, each eye is enlarged and
 * the nose and mouth are shrunk, each inside its own circle.
 */
async function loadChibi() {
  const c = look.chibi;
  const full = await sharp(source).rotate().removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const smallBy = 0.4; // the body is taken from a smaller copy, so shrinking it does not speckle
  const small = await sharp(source)
    .rotate()
    .resize(Math.round(full.info.width * smallBy))
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const BACKDROP = [24, 44, 72]; // past the edge of the photo: more backdrop
  const read = ({ data, info }, x, y) => {
    if (x < 0 || y < 0 || x > info.width - 1 || y > info.height - 1) return BACKDROP;
    const fx = Math.min(info.width - 1.001, x);
    const fy = Math.min(info.height - 1.001, y);
    const x0 = Math.floor(fx);
    const y0 = Math.floor(fy);
    const tx = fx - x0;
    const ty = fy - y0;
    const i = (y0 * info.width + x0) * 3;
    const j = i + info.width * 3;
    const out = [0, 0, 0];
    for (let k = 0; k < 3; k++) {
      const top = data[i + k] + (data[i + 3 + k] - data[i + k]) * tx;
      const bottom = data[j + k] + (data[j + 3 + k] - data[j + k]) * tx;
      out[k] = top + (bottom - top) * ty;
    }
    return out;
  };

  const chin = [c.chinAt[0] * W, c.chinAt[1] * H];
  const centre = chibiPlace(c.headCentre);
  const half = [c.headHalf[0] * c.head[0] + 16, c.headHalf[1] * c.head[1] + 16];
  const pulls = [
    [chibiPlace([(c.nose[0] + c.mouth[0]) / 2, (c.nose[1] + c.mouth[1]) / 2]), c.lowerFace],
    ...c.eyes.map((eye) => [chibiPlace(eye), c.eye]),
  ];

  const data = Buffer.alloc(N * 3);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      let qx = x;
      let qy = y;
      for (const [[ax, ay], { reach, grow }] of pulls) {
        const dx = qx - ax;
        const dy = qy - ay;
        const d = Math.hypot(dx, dy) / reach;
        if (d < 1) {
          const g = 1 / grow + (1 - 1 / grow) * d * d;
          qx = ax + dx * g;
          qy = ay + dy * g;
        }
      }
      const head = 1 - smoothstep(1, c.blend, Math.hypot((qx - centre[0]) / half[0], (qy - centre[1]) / half[1]));
      // Two places it could come from: as part of the head, or as part of the body.
      const hx = c.chin[0] + (qx - chin[0]) / c.head[0];
      const hy = c.chin[1] + (qy - chin[1]) / c.head[1];
      const bx = c.shoulders[0] + (qx - chin[0]) / c.body;
      const by = c.shoulders[1] + (qy - chin[1] - c.neck) / c.body;
      const px = bx + (hx - bx) * head;
      const py = by + (hy - by) * head;
      const sharpOne = head > 0.01 ? read(full, px, py) : null;
      const smallOne = head < 0.99 ? (px < c.left ? BACKDROP : read(small, px * smallBy, py * smallBy)) : null;
      const rgb = sharpOne && smallOne ? mix(smallOne, sharpOne, head) : (sharpOne ?? smallOne);
      const i = (y * W + x) * 3;
      data[i] = rgb[0];
      data[i + 1] = rgb[1];
      data[i + 2] = rgb[2];
    }
  }
  return data;
}

// The photo itself: the drawings' crop at the saved size. sharp leaves the camera's own data (EXIF) out of the file.
if (style === "photo") {
  const info = await sharp(source).rotate().extract(look.crop).resize(W / 2, H / 2, { kernel: "lanczos3" }).jpeg({ quality: 88 }).toFile(out);
  console.log(`Wrote ${out.startsWith(root) ? out.slice(root.length + 1) : out}, the photo itself: ${info.width}×${info.height}, ${Math.round(info.size / 1024)} KB.`);
  process.exit(0);
}

const data = style === "chibi" ? await loadChibi() : await loadCrop();

/** Where the painters find things in this drawing, as fractions of its width and height. */
const frame =
  style === "chibi"
    ? (() => {
        const c = look.chibi;
        const mouth = chibiLowerPlace(c.mouth);
        const centre = chibiPlace(c.headCentre);
        return {
          lips: [(mouth[0] - c.lipsHalf[0]) / W, (mouth[1] - c.lipsHalf[1]) / H, (mouth[0] + c.lipsHalf[0]) / W, (mouth[1] + c.lipsHalf[1]) / H],
          suitTop: c.chinAt[1] + 0.02,
          centre: [centre[0] / W, centre[1] / H],
          eyes: c.eyes.map((eye) => chibiPlace(eye)),
        };
      })()
    : {
        lips: look.lips,
        suitTop: look.suitTop,
        centre: look.centre,
        eyes: look.chibi.eyes.map(([x, y]) => [((x - look.crop.left) / look.crop.width) * W, ((y - look.crop.top) / look.crop.height) * H]),
      };

const R = new Float32Array(N);
const G = new Float32Array(N);
const B = new Float32Array(N);
const L = new Float32Array(N);
for (let i = 0; i < N; i++) {
  R[i] = data[i * 3] / 255;
  G[i] = data[i * 3 + 1] / 255;
  B[i] = data[i * 3 + 2] / 255;
  L[i] = 0.299 * R[i] + 0.587 * G[i] + 0.114 * B[i];
}

// 1. The backdrop is what is blue and can be reached from the top and the
//    sides. The shirt is blue too, but it is closed in by the jacket; the
//    search runs through a narrowed mask so a thin opening cannot let it out.
const blue = blur(Float32Array.from(B, (b, i) => b - R[i]), 5);
const open = blur(Float32Array.from(blue, (v) => (v > look.backdrop ? 1 : 0)), look.gap);
const back = new Uint8Array(N);
const stack = new Int32Array(N);
let top = 0;
const reach = (i) => {
  if (!back[i] && open[i] > 0.94) {
    back[i] = 1;
    stack[top++] = i;
  }
};
for (let x = 0; x < W; x++) reach(x);
for (let y = 0; y < H; y++) {
  reach(y * W);
  reach(y * W + W - 1);
}
while (top) {
  const i = stack[--top];
  const x = i % W;
  if (x > 0) reach(i - 1);
  if (x < W - 1) reach(i + 1);
  if (i >= W) reach(i - W);
  if (i < N - W) reach(i + W);
}
const grown = blur(Float32Array.from(back), look.gap);
for (let i = 0; i < N; i++) back[i] = grown[i] > 0.06 && blue[i] > look.backdrop ? 1 : 0;
const figure = blur(Float32Array.from(back, (v) => 1 - v), 3); // 0 in the backdrop, 1 in the figure

// 2. Ink: an extended difference of Gaussians. Dark areas fill in, and a
//    line appears wherever the tone changes quickly.
const fine = blur(L, look.ink.width);
const wide = blur(L, look.ink.width * 1.6);
const inkRaw = new Float32Array(N);
for (let i = 0; i < N; i++) {
  const s = (1 + look.ink.pull) * fine[i] - look.ink.pull * wide[i];
  inkRaw[i] = s >= look.ink.level ? 0 : Math.min(1, -Math.tanh(look.ink.edge * (s - look.ink.level)));
}
const ink = blur(inkRaw, 1.2);
dropSpecks(ink, look.speck);

// 3. What tells the parts of the figure apart.
const warm = blur(Float32Array.from(R, (r, i) => r - B[i]), 3); // skin is warm
const tone = blur(L, 4);
const near = blur(L, 2.5);
const far = blur(L, 22);
const smooth = blur(L, 5);
const level = blur(L, 18);
const fold = new Float32Array(N); // how fast the smoothed tone changes
for (let y = 1; y < H - 1; y++) {
  for (let x = 1; x < W - 1; x++) {
    const i = y * W + x;
    fold[i] = Math.hypot(smooth[i + 1] - smooth[i - 1], smooth[i + W] - smooth[i - W]) / (level[i] + 0.03);
  }
}

/** The araki style: flat colour, solid shadows, one clean outline, a ruled sunburst. */
function paintAraki(pixels) {
  const cx = frame.centre[0] * W;
  const cy = frame.centre[1] * H;
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const i = y * W + x;
      let c;
      if (figure[i] <= 0.5) {
        // The sunburst, from behind the head.
        const turn = (Math.atan2(y - cy, x - cx) / (2 * Math.PI) + 0.5) * look.rays;
        const ray = Math.floor(turn);
        c = turn - ray < 0.28 + 0.34 * uneven(ray) ? SOFT : PRI;
      } else {
        const skin = warm[i] > 0.07 && tone[i] > 0.2;
        const shirt = blue[i] > look.backdrop && !skin;
        if (ink[i] > 0.5) {
          c = INK;
          if (!skin) {
            const shine = (near[i] - far[i]) / (far[i] + 0.04);
            if ((shine > look.shine && L[i] > 0.1) || (y > frame.suitTop * H && fold[i] > look.fold)) c = VIOLET;
            else if (shirt) c = SHIRT;
          }
        } else if (skin) {
          const u = x / W;
          const v = y / H;
          const [l, t, r, b] = frame.lips;
          const lip = u > l && u < r && v > t && v < b && G[i] / (R[i] + 0.001) < 0.67 && warm[i] > 0.2;
          if (lip) c = PRI;
          else if (tone[i] >= look.shade) c = WHITE;
          else c = (x + y) % look.hatch.every < look.hatch.line && tone[i] < look.shade - look.hatch.inside ? INK : SOFT;
        } else if (shirt) c = SHIRT;
        else c = L[i] > 0.5 ? WHITE : VIOLET;
      }
      if (figure[i] > 0.18 && figure[i] < 0.82) c = INK; // the outline of the figure
      pixels[i * 3] = c[0];
      pixels[i * 3 + 1] = c[1];
      pixels[i * 3 + 2] = c[2];
    }
  }
}

/**
 * The face, with its holes closed: brows, eyes and nostrils are inside it.
 * `feature` marks what is darker than `level` in there, the small marks dropped.
 */
function faceMaps(level) {
  const skinAt = (i) => warm[i] > 0.07 && tone[i] > 0.2 && figure[i] > 0.5;
  const grownFace = blur(Float32Array.from({ length: N }, (_, i) => (skinAt(i) ? 1 : 0)), 14);
  const face = blur(Float32Array.from(grownFace, (v) => (v > 0.08 ? 1 : 0)), 14);
  const features = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    const s = (1 + look.ink.pull) * fine[i] - look.ink.pull * wide[i];
    features[i] = face[i] > 0.93 && s < level ? 1 : 0;
  }
  dropSpecks(features, look.speck);
  return { skinAt, face, feature: blur(features, 1.2) };
}

/** A repeatable random number from 0 to 1 for a pair of whole numbers. */
function rand(a, b, seed) {
  let n = (Math.imul(a | 0, 374761393) ^ Math.imul(b | 0, 668265263) ^ Math.imul(seed | 0, 1274126177)) | 0;
  n = Math.imul(n ^ (n >>> 13), 1103515245);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}

/** Smooth noise from 0 to 1: random values on a grid, eased between. */
function noise(x, y, seed) {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const fx = x - xi;
  const fy = y - yi;
  const sx = fx * fx * (3 - 2 * fx);
  const sy = fy * fy * (3 - 2 * fy);
  const a = rand(xi, yi, seed);
  const b = rand(xi + 1, yi, seed);
  const c = rand(xi, yi + 1, seed);
  const d = rand(xi + 1, yi + 1, seed);
  return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy;
}

/**
 * The sketch style. The photo is drawn the way a rough key-animation sketch
 * is: nothing is filled flat, every edge is gone over three times, and each
 * pass of the pencil strays its own way.
 */
function paintSketch(pixels) {
  const S = look.sketch;
  const cx = frame.centre[0] * W;
  const cy = frame.centre[1] * H;
  const clampX = (x) => (x < 0 ? 0 : x > W - 1 ? W - 1 : x | 0);
  const clampY = (y) => (y < 0 ? 0 : y > H - 1 ? H - 1 : y | 0);

  // How far each pass strays at every pixel: slow drift plus a little tremor.
  const stray = S.wobble.map((reach, k) => {
    const dx = new Float32Array(N);
    const dy = new Float32Array(N);
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        const i = y * W + x;
        dx[i] = reach * (2 * noise(x / 90, y / 90, S.seed + k * 11) - 1 + 0.5 * (2 * noise(x / 23, y / 23, S.seed + k * 11 + 1) - 1));
        dy[i] = reach * (2 * noise(x / 90, y / 90, S.seed + k * 11 + 2) - 1 + 0.5 * (2 * noise(x / 23, y / 23, S.seed + k * 11 + 3) - 1));
      }
    }
    return { dx, dy };
  });
  /** A map read where pass `k` of the pencil actually went. */
  const strayed = (map, i, x, y, k) => map[clampY(y + stray[k].dy[i]) * W + clampX(x + stray[k].dx[i])];

  // Lines: wherever the tone changes sharply, with the small marks dropped.
  const lines = new Float32Array(N);
  for (let i = 0; i < N; i++) lines[i] = -(fine[i] - wide[i]) / (wide[i] + 0.12) > S.line && figure[i] > 0.3 ? 1 : 0;
  dropSpecks(lines, S.lineSpeck);
  const line = blur(lines, 1.3);

  const { skinAt, face, feature } = faceMaps(S.features);

  /**
   * One layer of hatching: parallel strokes at an angle. Each stroke has its
   * own weight, starts and stops where it likes, and wobbles with pass 3.
   */
  const hatch = (i, x, y, angle, every, weight, layer) => {
    const px = x + stray[3].dx[i];
    const py = y + stray[3].dy[i];
    const along = px * Math.cos(angle) + py * Math.sin(angle);
    const across = -px * Math.sin(angle) + py * Math.cos(angle) + 5 * noise(along / 140, layer, S.seed + 40);
    const n = Math.floor(across / every);
    const thick = weight * (0.55 + 0.9 * rand(n, layer, S.seed + 41));
    if (across - n * every > thick) return false;
    return noise(along / 70 + rand(n, layer, S.seed + 42) * 50, n * 0.37, S.seed + 43 + layer) > 0.27;
  };

  // The mess behind: brush strokes, scribbles and spatter, painted into maps.
  const paint = new Uint8Array(N); // 0 nothing, 1 lavender, 2 periwinkle, 3 violet, 4 ink
  const brush = (x0, y0, x1, y1, half, colour, seed) => {
    const len = Math.hypot(x1 - x0, y1 - y0);
    const ux = (x1 - x0) / len;
    const uy = (y1 - y0) / len;
    for (let y = clampY(Math.min(y0, y1) - half * 2); y <= clampY(Math.max(y0, y1) + half * 2); y++) {
      for (let x = clampX(Math.min(x0, x1) - half * 2); x <= clampX(Math.max(x0, x1) + half * 2); x++) {
        const along = (x - x0) * ux + (y - y0) * uy;
        const across = -(x - x0) * uy + (y - y0) * ux;
        if (along < -half || along > len + half) continue;
        const edge = Math.abs(across) / (half * (0.7 + 0.6 * noise(along / 120, seed, S.seed + 50)));
        const end = Math.min(along + half, len + half - along) / (half * 1.5);
        if (edge > 1 || end < noise(across / 9, seed, S.seed + 51)) continue;
        // a dry brush: streaks along the stroke, more of them toward its edges
        if (noise(along / 160, across / 5 + seed * 9, S.seed + 52) < 0.16 + 0.42 * edge * edge) continue;
        paint[y * W + x] = colour;
      }
    }
  };
  const dot = (x0, y0, r, colour) => {
    for (let y = clampY(y0 - r); y <= clampY(y0 + r); y++) {
      for (let x = clampX(x0 - r); x <= clampX(x0 + r); x++) {
        if ((x - x0) ** 2 + (y - y0) ** 2 <= r * r) paint[y * W + x] = colour;
      }
    }
  };
  const scribble = (x0, y0, size, turns, colour, seed) => {
    const p = [0, 1, 2, 3, 4, 5].map((k) => rand(k, seed, S.seed + 60));
    for (let t = 0; t < turns * 2 * Math.PI; t += 0.004) {
      const grow = 0.35 + (0.65 * t) / (turns * 2 * Math.PI);
      const x = x0 + size * grow * (Math.sin(t * (1 + p[0]) + p[1] * 6) + 0.55 * Math.sin(t * (2.3 + p[2]) + p[3] * 6));
      const y = y0 + size * grow * 0.7 * (Math.cos(t * (1.2 + p[4]) + p[5] * 6) + 0.55 * Math.sin(t * (1.9 + p[1]) + p[0] * 6));
      dot(x, y, 1.6 + 1.2 * noise(t * 3, seed, S.seed + 61), colour);
    }
  };
  brush(-0.05 * W, 0.36 * H, 0.62 * W, 0.1 * H, 0.07 * W, 1, 1);
  brush(0.38 * W, 0.7 * H, 1.05 * W, 0.4 * H, 0.085 * W, 2, 2);
  brush(-0.05 * W, 0.83 * H, 0.42 * W, 0.6 * H, 0.05 * W, 1, 3);
  brush(0.55 * W, 0.2 * H, 1.05 * W, 0.05 * H, 0.035 * W, 2, 4);
  scribble(0.17 * W, 0.2 * H, 0.085 * W, 7, 3, 1);
  scribble(0.86 * W, 0.56 * H, 0.075 * W, 6, 4, 2);
  scribble(0.1 * W, 0.62 * H, 0.05 * W, 5, 3, 3);
  const spatter = new Uint8Array(N); // dots that land on top of everything
  {
    const centres = [[0.1, 0.1], [0.9, 0.16], [0.84, 0.74], [0.08, 0.5], [0.6, 0.06]];
    const onto = (x0, y0, r, colour) => {
      for (let y = clampY(y0 - r); y <= clampY(y0 + r); y++) {
        for (let x = clampX(x0 - r); x <= clampX(x0 + r); x++) {
          if ((x - x0) ** 2 + (y - y0) ** 2 <= r * r) spatter[y * W + x] = colour;
        }
      }
    };
    for (let k = 0; k < S.spatter; k++) {
      const [ux, uy] = centres[k % centres.length];
      const far = rand(k, 1, S.seed + 70) ** 1.6 * 0.3 * W; // most land near the middle of a splash
      const turn = rand(k, 2, S.seed + 70) * 2 * Math.PI;
      const r = 1.5 + 11 * rand(k, 3, S.seed + 70) ** 3 * (1 - far / (0.34 * W));
      onto(ux * W + far * Math.cos(turn), uy * H + far * Math.sin(turn), r, rand(k, 4, S.seed + 70) < 0.3 ? 3 : 4);
    }
  }

  const colours = [WHITE, SOFT, PRI, VIOLET, INK];
  const [slipX, slipY] = S.slip;
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const i = y * W + x;
      let c = WHITE;

      if (strayed(figure, i, x, y, 0) <= 0.5) {
        // Behind the figure: the brushwork, then focus lines drawn by hand.
        c = colours[paint[i]];
        const px = x + stray[3].dx[i] - cx;
        const py = y + stray[3].dy[i] - cy;
        const turn = (Math.atan2(py, px) / (2 * Math.PI) + 0.5) * S.focus.count;
        const k = Math.floor(turn);
        if (rand(k, 0, S.seed + 80) < S.focus.keep) {
          const reach = Math.hypot(px, py) / (0.62 * H);
          const stop = S.focus.inner[0] + (S.focus.inner[1] - S.focus.inner[0]) * rand(k, 1, S.seed + 80);
          const half = (0.05 + 0.3 * rand(k, 2, S.seed + 80) ** 3) * Math.min(1, (reach - stop) / 0.5);
          if (reach > stop && Math.abs(turn - k - 0.5) < half) c = rand(k, 3, S.seed + 80) < 0.25 ? VIOLET : INK;
        }
      } else {
        // The colour, slipped off its outline.
        const j = clampY(y - slipY + stray[2].dy[i]) * W + clampX(x - slipX + stray[2].dx[i]);
        const skin = skinAt(i);
        const skinThere = skinAt(j);
        const dark = !skin && face[i] <= 0.93; // hair, suit, shirt
        const hair = dark && y < frame.suitTop * H * 0.9;
        const shirt = dark && !hair && blue[i] > look.backdrop;
        const shine = (near[i] - far[i]) / (far[i] + 0.04);

        if (skinThere && figure[j] > 0.5) {
          const [l, t, r, b] = frame.lips;
          const lip = x / W > l && x / W < r && y / H > t && y / H < b && G[j] / (R[j] + 0.001) < 0.67 && warm[j] > 0.2;
          if (lip) c = PRI;
          else if (tone[j] < look.shade - 0.06) c = SOFT;
        } else if (figure[j] > 0.5) {
          const there = y - slipY < frame.suitTop * H * 0.9;
          c = there ? VIOLET : blue[j] > look.backdrop ? VIOLET : PRI;
          if (noise(x / 4, y / 60, S.seed + 90) < 0.13) c = WHITE; // the marker skips
        }

        // Tone, as hatching: one layer for a little shade, more for more.
        if (skin) {
          const t = strayed(tone, i, x, y, 3);
          if (t < look.shade + 0.02 && hatch(i, x, y, 0.82, 15, 4.2, 1)) c = VIOLET;
          if (t < look.shade - 0.1 && hatch(i, x, y, -0.5, 13, 4, 2)) c = INK;
        } else if (hair) {
          const lit = shine > look.shine && L[i] > 0.1;
          if (hatch(i, x, y, 1.25, 9, lit ? 2.5 : 6.2, 3)) c = INK;
          if (!lit && hatch(i, x, y, 0.5, 10, 6, 4)) c = INK;
          if (!lit && hatch(i, x, y, -0.6, 12, 6.5, 5)) c = INK;
        } else if (dark) {
          const crease = fold[i] > look.fold;
          if (!crease && hatch(i, x, y, 0.82, 12, 5.2, 6)) c = INK;
          if (!crease && hatch(i, x, y, -0.45, 14, 5, 7)) c = INK;
          if (shirt && hatch(i, x, y, 1.5, 9, 4.5, 8)) c = INK;
          if (!crease && near[i] < far[i] * 0.97 && hatch(i, x, y, 0.1, 10, 5, 9)) c = INK;
        }
        if (strayed(feature, i, x, y, 0) > 0.5) c = INK;
      }

      // The drawing: an under-drawing in violet, then ink, twice.
      const edge = (k) => {
        const f = strayed(figure, i, x, y, k);
        return f > 0.22 && f < 0.78;
      };
      if (strayed(line, i, x, y, 2) > 0.42 || edge(2)) c = VIOLET;
      if (strayed(line, i, x, y, 0) > 0.5 || strayed(line, i, x, y, 1) > 0.62 || edge(0) || edge(1)) c = INK;
      if (spatter[i]) c = colours[spatter[i]];

      pixels[i * 3] = c[0];
      pixels[i * 3 + 1] = c[1];
      pixels[i * 3 + 2] = c[2];
    }
  }
}

/**
 * The anime style: the photo's own colours, cleaned up the way a painted
 * cel is. Skin is two flat tones with a soft edge, with some of the photo
 * showing through; hair gets a band of gloss; the lines are thin and dark
 * violet; and the backdrop is a soft glow with discs of light.
 */
function paintAnime(pixels) {
  const A = look.anime;
  const cx = frame.centre[0] * W;
  const cy = frame.centre[1] * H;
  const { skinAt, face, feature } = faceMaps(A.features);
  const Rs = blur(R, 2.2);
  const Gs = blur(G, 2.2);
  const Bs = blur(B, 2.2);
  const form = blur(L, 9); // the big shapes of light and shade

  // The colour of this face where the light falls on it.
  const lit = [0, 0, 0];
  let count = 0;
  for (let i = 0; i < N; i++) {
    if (skinAt(i) && tone[i] > 0.62) {
      lit[0] += R[i];
      lit[1] += G[i];
      lit[2] += B[i];
      count++;
    }
  }
  for (let k = 0; k < 3; k++) lit[k] /= count || 1;
  const light = mix(lit, [1, 0.975, 0.955], A.pale);
  const shadow = [light[0] * 0.86, light[1] * 0.72, light[2] * 0.8];

  // Thin lines where the tone changes sharply: the sketch style's lines, drawn once.
  const lines = new Float32Array(N);
  for (let i = 0; i < N; i++) lines[i] = -(fine[i] - wide[i]) / (wide[i] + 0.12) > look.sketch.line && figure[i] > 0.3 ? 1 : 0;
  dropSpecks(lines, look.sketch.lineSpeck);
  const line = blur(lines, 1.1);

  // Colours as fractions of full red, green and blue: this style blends, so it needs them that way.
  const LINE = [0.16, 0.12, 0.27];
  const HAIR = [[0.1, 0.09, 0.24], [0.2, 0.18, 0.44], [0.62, 0.6, 0.97]]; // dark, mid, gloss
  const SUIT = [[0.09, 0.085, 0.2], [0.15, 0.14, 0.33], [0.27, 0.25, 0.54]]; // shade, cloth, the edge of a fold
  const CLOTH = [[0.2, 0.18, 0.5], [0.32, 0.29, 0.72]]; // the shirt: shade, cloth
  const SKY = [[0.95, 0.94, 1], [0.66, 0.64, 0.98]]; // the backdrop: top, bottom
  const LIGHT = [1, 1, 1];
  const discs = Array.from({ length: A.bokeh }, (_, k) => ({
    x: rand(k, 1, 91) * W,
    y: rand(k, 2, 91) * H,
    r: (0.03 + 0.07 * rand(k, 3, 91)) * W,
    a: 0.12 + 0.2 * rand(k, 4, 91),
  }));

  const image = new Float32Array(N * 3);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const i = y * W + x;

      // The backdrop: a soft sky, brightest behind the head.
      let c = mix(SKY[0], SKY[1], smoothstep(0, 1, y / H));
      const glow = Math.max(0, 1 - Math.hypot(x - cx, y - cy) / (0.62 * W));
      c = mix(c, LIGHT, 0.75 * glow * glow);
      for (const d of discs) {
        const off = Math.hypot(x - d.x, y - d.y) / d.r;
        if (off < 1) c = mix(c, LIGHT, d.a * smoothstep(1, 0.82, off));
      }

      const inFigure = smoothstep(0.38, 0.62, figure[i]);
      if (inFigure > 0) {
        const skin = warm[i] > 0.07 && tone[i] > 0.2;
        const lift = (near[i] - far[i]) / (far[i] + 0.04);
        const photo = [Rs[i], Gs[i], Bs[i]];
        let f;
        if (skin) {
          const cel = mix(shadow, light, smoothstep(A.shade - A.edge, A.shade + A.edge, 0.5 * tone[i] + 0.5 * form[i]));
          const own = photo.map((v, k) => Math.min(1, (v / lit[k]) * light[k]));
          const [l, t, r, b] = frame.lips;
          const lip = x / W > l && x / W < r && y / H > t && y / H < b && G[i] / (R[i] + 0.001) < 0.67 && warm[i] > 0.2;
          f = mix(cel, own, lip ? 0.8 : A.real);
        } else if (face[i] > 0.93) {
          // Brows and eyes: the photo itself, with more contrast.
          f = photo.map((v) => Math.min(1, Math.max(0, (v - 0.42) * 1.35 + 0.47)));
        } else if (y < frame.suitTop * H * 0.9) {
          f = mix(HAIR[0], HAIR[1], smoothstep(0, 0.16, lift));
          if (L[i] > 0.1) f = mix(f, HAIR[2], 0.9 * smoothstep(look.shine * 0.85, look.shine * 1.9, lift));
        } else if (blue[i] > look.backdrop) {
          f = mix(CLOTH[0], CLOTH[1], smoothstep(0.06, 0.16, tone[i]));
          f = mix(f, LIGHT, smoothstep(0.4, 0.6, near[i])); // the buttons
        } else {
          f = mix(SUIT[0], SUIT[1], smoothstep(-0.12, 0.1, (smooth[i] - level[i]) / (level[i] + 0.03)));
          f = mix(f, SUIT[2], 0.9 * smoothstep(look.fold, look.fold * 2.2, fold[i]));
        }
        f = mix(f, LINE, smoothstep(0.35, 0.65, feature[i]));
        if (skin || face[i] > 0.93) f = mix(f, LINE, 0.85 * smoothstep(0.4, 0.7, line[i]));
        c = mix(c, f, inFigure);
      }

      // One thin outline round the figure.
      const rim = 1 - Math.abs(figure[i] - 0.5) / 0.14;
      if (rim > 0) c = mix(c, LINE, 0.9 * Math.min(1, rim * 1.5));

      image[i * 3] = c[0];
      image[i * 3 + 1] = c[1];
      image[i * 3 + 2] = c[2];
    }
  }

  // A catch of light in each eye, only where the eye is dark.
  for (const [ex, ey] of frame.eyes) {
    for (const [dx, dy, r] of [[-5, -6, 4.5], [5, 4, 2.4]]) {
      for (let y = Math.floor(ey + dy - r); y <= ey + dy + r; y++) {
        for (let x = Math.floor(ex + dx - r); x <= ex + dx + r; x++) {
          const i = y * W + x;
          if ((x - ex - dx) ** 2 + (y - ey - dy) ** 2 <= r * r && L[i] < 0.3) image.fill(1, i * 3, i * 3 + 3);
        }
      }
    }
  }

  // Bloom: the brightest parts spill a little light over their surroundings.
  const bright = new Float32Array(N);
  for (let i = 0; i < N; i++) bright[i] = Math.max(0, 0.3 * image[i * 3] + 0.59 * image[i * 3 + 1] + 0.11 * image[i * 3 + 2] - 0.78);
  const spill = blur(bright, 14);
  for (let i = 0; i < N; i++) {
    for (let k = 0; k < 3; k++) pixels[i * 3 + k] = Math.round(255 * Math.min(1, image[i * 3 + k] + 0.5 * spill[i]));
  }
}

/**
 * The chibi style: the warped photo, drawn as a sticker. Flat colour, a
 * thick outline, a white border, fewer shadows, no nose, a shine in each eye
 * and a blush on each cheek.
 */
function paintChibi(pixels) {
  const c = look.chibi;
  const cx = frame.centre[0] * W;
  const cy = frame.centre[1] * H;
  const solid = Float32Array.from(figure, (v) => (v > 0.5 ? 1 : 0));
  const outline = blur(solid, 4);
  const border = blur(solid, 15);
  const marks = Float32Array.from(ink, (v) => (v > 0.5 ? 1 : 0));
  dropSpecks(marks, c.speck);
  const bold = blur(marks, 2.2); // the ink, heavier
  const redness = blur(Float32Array.from(G, (g, i) => g / (R[i] + 0.001)), 3); // lips are redder than skin
  const nose = chibiLowerPlace(c.nose);

  const [eyeA, eyeB] = frame.eyes;
  const gap = Math.hypot(eyeB[0] - eyeA[0], eyeB[1] - eyeA[1]);
  const cheeks = [[eyeA[0] - 0.12 * gap, eyeA[1] + 0.52 * gap], [eyeB[0] + 0.12 * gap, eyeB[1] + 0.52 * gap]];
  const shines = frame.eyes.flatMap(([ex, ey]) => [
    [ex - 0.13 * c.eye.reach, ey - 0.15 * c.eye.reach, 0.11 * c.eye.reach],
    [ex + 0.12 * c.eye.reach, ey + 0.12 * c.eye.reach, 0.05 * c.eye.reach],
  ]);
  const stars = Array.from({ length: 16 }, (_, k) => [rand(k, 1, 33) * W, rand(k, 2, 33) * H, (0.018 + 0.03 * rand(k, 3, 33)) * W]);

  const CHIP = [0xf4, 0xf3, 0xfc];
  const DOT = [0xcf, 0xcb, 0xff];
  const BLUSH = [0xd9, 0xd5, 0xff];
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const i = y * W + x;
      let colour;
      if (figure[i] <= 0.5) {
        // Behind: a spotted disc round the head, stars, and the sticker's white border.
        const onDisc = Math.hypot(x - cx, y - cy) < 0.5 * W;
        colour = onDisc ? SOFT : CHIP;
        if (onDisc && Math.hypot(((x + (Math.floor(y / 46) % 2) * 23) % 46) - 23, (y % 46) - 23) < 7) colour = DOT;
        for (const [sx, sy, r] of stars) {
          if (Math.abs(x - sx) ** (2 / 3) + Math.abs(y - sy) ** (2 / 3) < r ** (2 / 3)) colour = onDisc ? WHITE : PRI;
        }
        if (border[i] > 0.07) colour = WHITE;
      } else {
        const skin = warm[i] > 0.07 && tone[i] > 0.2;
        const shirt = blue[i] > look.backdrop && !skin;
        const onNose = ((x - nose[0]) / 72) ** 2 + ((y - nose[1]) / 50) ** 2 < 1;
        if (bold[i] > 0.4 && !onNose) {
          colour = INK;
          if (!skin) {
            const shine = (near[i] - far[i]) / (far[i] + 0.04);
            if ((shine > look.shine && L[i] > 0.1) || (y > frame.suitTop * H && fold[i] > look.fold)) colour = VIOLET;
            else if (shirt) colour = SHIRT;
          }
          for (const [sx, sy, r] of shines) if ((x - sx) ** 2 + (y - sy) ** 2 < r * r) colour = WHITE;
        } else if (skin) {
          const [l, t, r, b] = frame.lips;
          const lip = x / W > l && x / W < r && y / H > t && y / H < b && redness[i] < 0.67 && warm[i] > 0.2;
          colour = lip ? PRI : tone[i] < look.shade - c.lessShade ? SOFT : WHITE;
          for (const [bx, by] of cheeks) {
            const far2 = ((x - bx) / (0.2 * gap)) ** 2 + ((y - by) / (0.1 * gap)) ** 2;
            if (far2 < 1 && !lip) colour = far2 < 0.45 && (x - bx + (y - by) * 0.7 + 400) % 24 < 6 ? PRI : BLUSH;
          }
        } else if (shirt) colour = SHIRT;
        else colour = L[i] > 0.5 ? WHITE : VIOLET;
      }
      if (outline[i] > 0.12 && outline[i] < 0.88) colour = INK;
      pixels[i * 3] = colour[0];
      pixels[i * 3 + 1] = colour[1];
      pixels[i * 3 + 2] = colour[2];
    }
  }
}

const pixels = Buffer.alloc(N * 3);
({ sketch: paintSketch, anime: paintAnime, chibi: paintChibi, araki: paintAraki })[style](pixels);

const info = await sharp(pixels, { raw: { width: W, height: H, channels: 3 } })
  .resize(W / 2, H / 2, { kernel: "lanczos3" })
  .jpeg({ quality: 90, chromaSubsampling: "4:4:4" })
  .toFile(out);

console.log(`Wrote ${out.startsWith(root) ? out.slice(root.length + 1) : out} in the ${style} style: ${info.width}×${info.height}, ${Math.round(info.size / 1024)} KB.`);
