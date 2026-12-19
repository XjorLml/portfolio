/**
 * A library of anime-style effects for ordinary controls. Each effect is
 * drawn on a canvas over the page, takes typed settings, and leaves by
 * shrinking or thinning, never by fading.
 *
 *   const vfx = createVfx();
 *   vfx.play("burst", button, { radius: 80, spikes: 20 });
 *
 * It grew from the core of Sakuga VFX by Justin Finkelman (MIT). See
 * README.md and LICENSE in this folder.
 */
export { createVfx, type EffectName, type EffectOptions, type Vfx } from "./vfx";
export {
  Engine,
  defaultPalette,
  type Box,
  type CommonOptions,
  type Draw,
  type Handle,
  type Layer,
  type Options,
  type Palette,
  type Stage,
  type TracedWord,
  type VfxOptions,
  type Where,
} from "./engine";
export {
  angle,
  bool,
  choice,
  commonParams,
  defineEffect,
  num,
  text,
  valuesOf,
  type Effect,
  type Group,
  type Param,
  type Params,
  type Values,
} from "./effect";
export { catalogue, effects } from "./effects";
export { cssColor, palettes } from "./palettes";
export { press, type Press, type PressOptions } from "./press";
export {
  celebrate,
  deny,
  impact,
  pop,
  recipes,
  sparkle,
  tap,
  whoosh,
  type RecipeOptions,
  type WordOptions,
} from "./recipes";
export { clamp, ease, lerp, random, Spring, TAU, type Random } from "./math";
