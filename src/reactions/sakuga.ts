/**
 * The part of the Sakuga VFX core this site uses, typed.
 *
 * The core ships inside every Sakuga component file (public/sakuga-vfx/, MIT)
 * and sets window.SakugaFX when the first one loads. Nothing here imports it:
 * the files are loaded as plain scripts, after the page is usable.
 */

/** A point in page coordinates, with the size of the element it came from. */
export type Box = { x: number; y: number; w: number; h: number };

export interface Spring {
  x: number;
  v: number;
  to: number;
  step(dt: number): number;
}

/** A press: squash flat while held, overshoot on release. */
export interface Squash {
  s: Spring;
  pop: Spring;
  tilt: Spring;
  step(dt: number): void;
}

/** A canvas behind one control. Opaque: it is only ever passed back to the core. */
export type Layer = { readonly c: HTMLCanvasElement };

/** Colours for the lettering: the fill, the edge, or screentone dots. */
export type Lettering = { col?: string; edge?: string; dots?: boolean };

type Fx<Options> = (x: number, y: number, options?: Options) => void;

/** The base for every Sakuga element: a shadow root, and one frame callback on the shared clock. */
export declare class SakugaBase extends HTMLElement {
  root: ShadowRoot;
  render(): string;
  setup(): void;
  frame(dt: number): void;
  backLayer(): Layer;
}

export interface SakugaFX {
  /** True under prefers-reduced-motion. The core then draws no effects at all. */
  readonly calm: boolean;
  /** Stops the clock, so a test can step it with advance(). */
  paused: boolean;
  /** The effects are drawn on a canvas, so their colours live here, not in CSS. */
  readonly P: {
    fill: string;
    shade: string;
    line: string;
    accent: string;
    ink: string;
    sfx: [fill: string, edge: string];
  };
  Spring: new (x?: number, k?: number, d?: number) => Spring;
  Base: typeof SakugaBase;
  define(tag: string, element: CustomElementConstructor): void;
  /** Where an element is on the page. fx and fy pick a point inside it, 0 to 1. */
  at(element: Element, fx?: number, fy?: number): Box;
  squashy(element: HTMLElement, options?: { low?: number; k?: number; d?: number; wide?: number }): Squash;
  /** A delay on the core's clock, not setTimeout, so a stopped clock stops it too. */
  later(ms: number, run: () => void): void;
  advance(dt: number): void;
  rnd(a?: number, b?: number): number;
  hollow(): Lettering;
  dotted(): Lettering;

  ticks: Fx<{ dir?: number; n?: number; r?: number; len?: number; fan?: number; life?: number }>;
  wob: Fx<{ dir?: number; r?: number; life?: number }>;
  kira: Fx<{ r?: number; life?: number }>;
  burst: Fx<{ r?: number; spikes?: number; life?: number; layer?: Layer }>;
  shards: Fx<{ n?: number; speed?: number; size?: number; life?: number; arc?: number; grav?: number; dir?: number }>;
  puff: Fx<{ size?: number; n?: number; vx?: number; vy?: number; life?: number }>;
  donut: Fx<{ r?: number; vx?: number; vy?: number; life?: number }>;
  slash: Fx<{ len?: number; ang?: number; life?: number; thick?: number }>;
  sfx(word: string, x: number, y: number, options?: Lettering & { size?: number; rot?: number; life?: number }): void;
}

declare global {
  interface Window {
    SakugaFX?: SakugaFX;
  }
}

/** The core, once a Sakuga file has loaded. Undefined before that, and with scripting off. */
export function getFx(): SakugaFX | undefined {
  return typeof window === "undefined" ? undefined : window.SakugaFX;
}

/** A delay on the core's clock when there is one, so tests can step it. */
export function later(ms: number, run: () => void): void {
  const fx = getFx();
  if (fx) fx.later(ms, run);
  else setTimeout(run, ms);
}
