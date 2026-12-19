import type { Effect, Params } from "./effect";
import { catalogue, effects } from "./effects";
import { Engine, type Options, type VfxOptions, type Where } from "./engine";

export type EffectName = keyof typeof catalogue;

/** The settings one built-in effect takes: its own, plus the ones every effect takes. */
export type EffectOptions<K extends EffectName> = (typeof catalogue)[K] extends Effect<infer S> ? Options<S> : never;

export interface Vfx extends Engine {
  /** Plays a built-in effect by name. */
  play<K extends EffectName>(name: K, where: Where, options?: EffectOptions<K>): void;
  /** Every built-in effect, with its description and its settings. */
  readonly effects: readonly Effect[];
}

/**
 * Makes an engine with the built-in effects on it. One is enough for a page.
 * It touches the page only when the first effect plays, so it is safe to
 * make where there is no window yet.
 */
export function createVfx(options?: VfxOptions): Vfx {
  const engine = new Engine(options);
  return Object.assign(engine, {
    effects,
    play<K extends EffectName>(name: K, where: Where, given?: EffectOptions<K>) {
      engine.run(catalogue[name] as Effect, where, given as Options<Params>);
    },
  });
}
