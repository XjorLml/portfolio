import type { Effect } from "../effect";
import { glint, twinkle } from "./glints";
import { burst, cross, focus, rays, shockwave, tone } from "./impact";
import { bolt, lines, scribble, slash, swirl, ticks, wobble } from "./lines";
import { bubbles, confetti, drops, scatter, shards, splash } from "./particles";
import { dust, puff, smokeRing } from "./smoke";
import { anger, word } from "./symbols";

/** Every built-in effect, by the name vfx.play() takes. */
export const catalogue = {
  burst,
  shockwave,
  tone,
  focus,
  cross,
  rays,
  shards,
  confetti,
  scatter,
  drops,
  splash,
  bubbles,
  puff,
  smokeRing,
  dust,
  ticks,
  lines,
  slash,
  wobble,
  bolt,
  swirl,
  scribble,
  glint,
  twinkle,
  word,
  anger,
};

/** The same effects as a list, in the order the gallery shows them. */
export const effects: Effect[] = Object.values(catalogue);
