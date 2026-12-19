import { valuesOf, type Effect, type Params, type Values } from "./effect";
import { clamp, random, TAU, type Random } from "./math";

/**
 * The engine: one clock, the canvases the effects are drawn on, and the
 * colours they are drawn in. It knows nothing about any particular effect.
 *
 * Effects are placed in page coordinates, so they scroll with whatever they
 * came from. Under prefers-reduced-motion nothing is drawn at all.
 */

/** Effects are drawn on a canvas, so their colours live here, not in CSS. */
export interface Palette {
  /** The lit side of a shape. */
  fill: string;
  /** The shadow side. */
  shade: string;
  /** Outlines and drawn strokes. */
  line: string;
  /** Wedges, needles and anything that should catch the eye. */
  accent: string;
  /** Lettering. */
  ink: string;
  /** The edge around lettering: normally the page colour. */
  paper: string;
}

/** k runs 0 to 1 over the effect's life, t is seconds since it started, dt is seconds since the last frame. */
export type Draw = (g: CanvasRenderingContext2D, k: number, t: number, dt: number) => void;

export interface Layer {
  readonly canvas: HTMLCanvasElement;
}

export interface Handle {
  stop(): void;
}

/** A point in page coordinates, with the size of the element it came from. */
export type Box = { x: number; y: number; w: number; h: number };

/** Where to play: a point on the page, an element (its centre), or a spot on an element. */
export type Where =
  | { x: number; y: number }
  | Element
  | { el: Element; ax?: number; ay?: number; dx?: number; dy?: number };

/** Settings every effect takes, on top of its own. */
export interface CommonOptions {
  /** Size, around the point it was played at. 1 is as designed. */
  scale?: number;
  /** A turn around that point, in radians. */
  rotate?: number;
  /** Playback rate. 2 is twice as fast, 0.5 is slow motion. */
  rate?: number;
  /** Milliseconds to wait before it starts. */
  delay?: number;
  opacity?: number;
  /** Line weight for this play. Multiplies the engine's own. */
  weight?: number;
  /** Colours for this play only. */
  colors?: Partial<Palette>;
  /** The same seed plays the same way every time. */
  seed?: number;
  /** Another canvas to draw on, such as one from behind(). */
  layer?: Layer;
}

export type Options<S extends Params> = Partial<Values<S>> & CommonOptions;

export interface ShapeStyle {
  /** Outline width. */
  lw?: number;
  /** How far the lit side is slid up and to the left. */
  off?: number;
  fill?: string;
  rule?: CanvasFillRule;
}

export interface BlobStyle {
  lw?: number;
  /** Which side the light is on: -1 left, 1 right. */
  lx?: number;
  /** Draws the cumulus lines inside a cloud. */
  arcs?: boolean;
  deep?: number;
}

export type Circle = readonly [x: number, y: number, r: number];

/** Lettering drawn by hand and traced: its width, its height and an SVG path. */
export type TracedWord = { w: number; h: number; path: string };

/** What an effect is given to work with. */
export interface Stage {
  /** The colours for this play. */
  readonly P: Palette;
  /** The line weight for this play. */
  readonly w: number;
  readonly rnd: Random;
  /** Somewhere to keep anything costly to make twice, such as painted lettering. */
  readonly cache: Map<string, unknown>;
  /** Traced words the "word" effect draws in place of a font. See Engine.lettering. */
  readonly lettering: ReadonlyMap<string, TracedWord>;
  /** Draws for `life` seconds, then stops. */
  add(life: number, draw: Draw): void;
  /** A delay on the engine's clock. */
  later(ms: number, run: () => void): void;
  /** Cel shading: an outline, the shadow tone, then the lit side slid up and to the left. */
  shape(g: CanvasRenderingContext2D, path: Path2D, style?: ShapeStyle): void;
  /** Circles shaded as one shape: smoke and clouds. */
  blob(g: CanvasRenderingContext2D, circles: readonly Circle[], style?: BlobStyle): void;
}

export interface VfxOptions {
  palette?: Partial<Palette>;
  /** Line weight for everything. 1 is as designed. */
  weight?: number;
  /** 0.25 is slow motion. */
  timeScale?: number;
  /** For the canvas that sits over the page. */
  zIndex?: number;
  maxDpr?: number;
  /** "respect" draws nothing under prefers-reduced-motion. "ignore" always draws. */
  reducedMotion?: "respect" | "ignore";
}

/** The colours of Sakuga VFX, which this library grew from. */
export const defaultPalette: Palette = {
  fill: "#ffffff",
  shade: "#b8b3ff",
  line: "#5a4fd8",
  accent: "#ff5fa8",
  ink: "#1d1a4a",
  paper: "#ffffff",
};

interface Live {
  t: number;
  life: number;
  draw: Draw;
  dead?: boolean;
}

interface LayerState extends Layer {
  g: CanvasRenderingContext2D | null;
  live: Live[];
  dirty: boolean;
  /** Keeps a canvas behind an element matched to where the element is. */
  sync?: () => void;
}

export class Engine {
  palette: Palette;
  weight: number;
  timeScale: number;
  /** Stops the clock, so a test can step it with advance(). */
  paused = false;
  readonly cache = new Map<string, unknown>();
  /**
   * Hand-drawn words for the "word" effect. Add one under a name, then play
   * the effect with that name as its text, and the drawing is used in place
   * of a font: vfx.lettering.set("don", { w, h, path }).
   */
  readonly lettering = new Map<string, TracedWord>();

  private readonly zIndex: number;
  private readonly maxDpr: number;
  private readonly reducedMotion: "respect" | "ignore";
  private motion: MediaQueryList | null = null;
  private front: LayerState | null = null;
  private layers: LayerState[] = [];
  private readonly backs = new WeakMap<Element, LayerState>();
  private readonly frames = new Set<(dt: number) => void>();
  private timers: { at: number; run: () => void }[] = [];
  private now = 0;
  private last = 0;
  private running = false;
  private request = 0;
  private dpr = 1;

  constructor(options: VfxOptions = {}) {
    this.palette = { ...defaultPalette, ...options.palette };
    this.weight = options.weight ?? 1;
    this.timeScale = options.timeScale ?? 1;
    this.zIndex = options.zIndex ?? 2147483000;
    this.maxDpr = options.maxDpr ?? 2.5;
    this.reducedMotion = options.reducedMotion ?? "respect";
  }

  /** True under prefers-reduced-motion. Nothing is drawn then, and press() does not move anything. */
  get calm(): boolean {
    if (this.reducedMotion === "ignore" || typeof matchMedia === "undefined") return false;
    this.motion ??= matchMedia("(prefers-reduced-motion: reduce)");
    return this.motion.matches;
  }

  // ---- Playing ----

  /** Plays an effect. Use this for an effect of your own; vfx.play("name") covers the built-in ones. */
  run<S extends Params>(effect: Effect<S>, where: Where, options: Options<S> = {}): void {
    if (this.calm || typeof document === "undefined") return;
    const { scale = 1, rotate = 0, rate = 1, delay = 0, opacity = 1, layer, seed } = options;
    const settings = valuesOf(effect.params);
    for (const key of Object.keys(settings) as (keyof Values<S>)[]) {
      const given = (options as Partial<Values<S>>)[key];
      if (given !== undefined) settings[key] = given;
    }

    const start = () => {
      // Measured now, not when it was asked for: after a delay the element may have moved.
      const { x, y } = this.point(where);
      const P = options.colors ? { ...this.palette, ...options.colors } : this.palette;
      const w = this.weight * (options.weight ?? 1);
      const plain = scale === 1 && rotate === 0;
      const stage: Stage = {
        P,
        w,
        rnd: random(seed),
        cache: this.cache,
        lettering: this.lettering,
        add: (life, draw) => {
          this.add(
            life / rate,
            (g, k, t, dt) => {
              if (opacity < 1) g.globalAlpha = opacity;
              if (!plain) {
                g.translate(x, y);
                g.rotate(rotate);
                g.scale(scale, scale);
                g.translate(-x, -y);
              }
              draw(g, k, t * rate, dt * rate);
            },
            layer,
          );
        },
        later: (ms, run) => this.later(ms / rate, run),
        shape: (g, path, { lw = 1.5, off = 3, fill = P.fill, rule = "nonzero" } = {}) => {
          g.save();
          g.lineWidth = lw * 2 * w;
          g.strokeStyle = P.line;
          g.stroke(path);
          g.fillStyle = P.shade;
          g.fill(path, rule);
          g.clip(path, rule);
          g.translate(-off * 0.7, -off);
          g.fillStyle = fill;
          g.fill(path, rule);
          g.restore();
        },
        blob: (g, circles, { lw = 1.5, lx = -1, arcs = false, deep = 1 } = {}) => {
          const all = new Path2D();
          for (const [cx, cy, r] of circles) {
            if (r <= 0.3) continue;
            all.moveTo(cx + r, cy);
            all.arc(cx, cy, r, 0, TAU);
          }
          const first = circles[0]?.[2] ?? 8;
          g.save();
          g.lineWidth = lw * 2 * w;
          g.strokeStyle = P.line;
          g.stroke(all);
          g.fillStyle = P.shade;
          g.fill(all);
          g.clip(all);
          g.save();
          g.translate(lx * first * 0.2 * deep, -first * 0.26 * deep);
          g.fillStyle = P.fill;
          g.fill(all);
          g.restore();
          if (arcs) {
            g.strokeStyle = P.line;
            g.lineWidth = lw * 0.75 * w;
            g.beginPath();
            for (const [cx, cy, r] of circles) {
              if (r <= 3) continue;
              g.moveTo(cx + Math.cos(-2.7) * r, cy + Math.sin(-2.7) * r);
              g.arc(cx, cy, r, -2.7, -0.5);
            }
            g.stroke();
          }
          g.restore();
        },
      };
      effect.spawn(stage, x, y, settings);
    };

    if (delay > 0) this.later(delay, start);
    else start();
  }

  /** Draws for `life` seconds on the page canvas, or on the layer given. For drawing that is not an effect. */
  add(life: number, draw: Draw, layer?: Layer): Handle {
    const live: Live = { t: 0, life, draw };
    const handle = { stop: () => void (live.dead = true) };
    if (this.calm || typeof document === "undefined") return handle;
    const target = (layer as LayerState | undefined) ?? this.ensureFront();
    target.live.push(live);
    this.start();
    return handle;
  }

  /** Draws every frame until its handle is stopped. */
  persist(draw: Draw, layer?: Layer): Handle {
    return this.add(Infinity, draw, layer);
  }

  /** Removes everything that is playing. */
  clear(): void {
    for (const layer of this.layers) layer.live = [];
    this.start();
  }

  // ---- Places ----

  /** Where an element is on the page. ax and ay pick a point inside it, 0 to 1. */
  at(el: Element, ax = 0.5, ay = 0.5): Box {
    const box = el.getBoundingClientRect();
    return {
      x: box.left + scrollX + box.width * ax,
      y: box.top + scrollY + box.height * ay,
      w: box.width,
      h: box.height,
    };
  }

  private point(where: Where): { x: number; y: number } {
    if (where instanceof Element) return this.at(where);
    if ("el" in where) {
      const box = this.at(where.el, where.ax, where.ay);
      return { x: box.x + (where.dx ?? 0), y: box.y + (where.dy ?? 0) };
    }
    return where;
  }

  // ---- Layers ----

  /** Draws on a canvas of your own. Size and place it with CSS; the engine keeps its pixels matched. */
  layer(canvas: HTMLCanvasElement): Layer {
    const made: LayerState = { canvas, g: canvas.getContext("2d"), live: [], dirty: false };
    this.layers.push(made);
    return made;
  }

  /**
   * A canvas behind an element, for effects that should show around it and
   * not over it. The canvas is added just before the element and reaches
   * `pad` pixels past it on every side. The element's parent is given
   * `isolation: isolate` if it has none, or the canvas would fall behind the
   * page.
   */
  behind(el: HTMLElement, pad = 120): Layer | undefined {
    const had = this.backs.get(el);
    if (had?.canvas.isConnected) return had;
    const parent = el.parentElement;
    if (!parent) return undefined;

    const canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");
    canvas.dataset.vfx = "behind";
    canvas.style.cssText = "position:absolute;pointer-events:none;z-index:-1";
    if (getComputedStyle(parent).isolation !== "isolate") parent.style.isolation = "isolate";
    parent.insertBefore(canvas, el);

    const made = this.layer(canvas) as LayerState;
    made.sync = () => {
      canvas.style.left = `${el.offsetLeft - pad}px`;
      canvas.style.top = `${el.offsetTop - pad}px`;
      canvas.style.width = `${el.offsetWidth + pad * 2}px`;
      canvas.style.height = `${el.offsetHeight + pad * 2}px`;
    };
    made.sync();
    this.backs.set(el, made);
    return made;
  }

  private ensureFront(): LayerState {
    if (this.front) return this.front;
    const canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");
    // Marked, so a page can hide every effect in print: canvas[data-vfx] { display: none }.
    canvas.dataset.vfx = "front";
    canvas.style.cssText = `position:fixed;left:0;top:0;pointer-events:none;z-index:${this.zIndex}`;
    document.body.append(canvas);
    this.front = this.layer(canvas) as LayerState;
    this.resize();
    addEventListener("resize", this.resize);
    return this.front;
  }

  private resize = () => {
    this.dpr = Math.min(this.maxDpr, devicePixelRatio || 1);
    const canvas = this.front?.canvas;
    if (!canvas) return;
    canvas.style.width = `${innerWidth}px`;
    canvas.style.height = `${innerHeight}px`;
    canvas.width = Math.round(innerWidth * this.dpr);
    canvas.height = Math.round(innerHeight * this.dpr);
    if (this.front) this.front.dirty = true;
    this.start();
  };

  // ---- The clock ----

  /** A delay on this clock, not setTimeout, so a stopped clock stops it too. */
  later(ms: number, run: () => void): void {
    this.timers.push({ at: this.now + ms / 1000, run });
    this.start();
  }

  /** Calls back every frame until the returned function is called. */
  frame(run: (dt: number) => void): () => void {
    this.frames.add(run);
    this.start();
    return () => void this.frames.delete(run);
  }

  /** Moves the clock on by dt seconds. The loop does this; a test can do it by hand while paused. */
  advance(dt: number): void {
    this.now += dt;
    const due = this.timers.filter((timer) => timer.at <= this.now).sort((a, b) => a.at - b.at);
    if (due.length) this.timers = this.timers.filter((timer) => !due.includes(timer));
    for (const timer of due) timer.run();
    for (const run of [...this.frames]) run(dt);
    this.draw(dt);
  }

  private draw(dt: number): void {
    const { dpr } = this;
    for (const layer of this.layers) {
      const { canvas, g } = layer;
      if (!g || (!layer.live.length && !layer.dirty)) continue;
      let left = scrollX;
      let top = scrollY;
      if (layer !== this.front) {
        if (!canvas.isConnected) {
          layer.live = [];
          layer.dirty = false;
          continue;
        }
        layer.sync?.();
        const box = canvas.getBoundingClientRect();
        const width = Math.round(box.width * dpr);
        const height = Math.round(box.height * dpr);
        if (canvas.width !== width) canvas.width = width;
        if (canvas.height !== height) canvas.height = height;
        left += box.left;
        top += box.top;
      }
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.clearRect(0, 0, canvas.width / dpr, canvas.height / dpr);
      g.translate(-left, -top);
      g.lineJoin = g.lineCap = "round";
      layer.live = layer.live.filter((live) => !live.dead && (live.t += dt) < live.life);
      for (const live of layer.live) {
        g.save();
        live.draw(g, live.t / live.life, live.t, dt);
        g.restore();
      }
      layer.dirty = layer.live.length > 0;
    }
  }

  private get idle(): boolean {
    return !this.frames.size && !this.timers.length && this.layers.every((layer) => !layer.live.length && !layer.dirty);
  }

  private start(): void {
    if (this.running || typeof requestAnimationFrame === "undefined") return;
    this.running = true;
    this.last = performance.now();
    this.request = requestAnimationFrame(this.loop);
  }

  private loop = (ms: number) => {
    if (!this.running) return;
    // A frame's timestamp can be earlier than the moment the loop started.
    const dt = clamp((ms - this.last) / 1000, 0, 0.034);
    this.last = ms;
    if (!this.paused) this.advance(dt * this.timeScale);
    // The loop stops when there is nothing left to draw or wait for.
    if (this.idle) {
      this.running = false;
      return;
    }
    this.request = requestAnimationFrame(this.loop);
  };

  /** Stops everything and removes the canvases this engine added. */
  destroy(): void {
    this.running = false;
    if (typeof cancelAnimationFrame !== "undefined") cancelAnimationFrame(this.request);
    if (this.front) removeEventListener("resize", this.resize);
    for (const layer of this.layers) if (layer === this.front || layer.sync) layer.canvas.remove();
    this.layers = [];
    this.front = null;
    this.timers = [];
    this.frames.clear();
    this.cache.clear();
  }
}
