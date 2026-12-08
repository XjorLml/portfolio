import type { Stage } from "./engine";

/**
 * An effect describes its own settings. Each setting carries its default and,
 * for a number, the range that still looks right. The gallery builds its
 * controls from this, and TypeScript builds the options type from it.
 */
export type NumberParam = { kind: "number"; value: number; min: number; max: number; step: number };
/** In radians. 0 points right, and a positive angle turns clockwise, as on a canvas. */
export type AngleParam = { kind: "angle"; value: number };
export type BoolParam = { kind: "bool"; value: boolean };
export type ChoiceParam<T extends string = string> = { kind: "choice"; value: T; options: readonly T[] };
export type TextParam = { kind: "text"; value: string };
export type Param = NumberParam | AngleParam | BoolParam | ChoiceParam | TextParam;
export type Params = Record<string, Param>;

/** The settings an effect receives: every one filled in. */
export type Values<S extends Params> = { -readonly [K in keyof S]: S[K]["value"] };

export const num = (value: number, min: number, max: number, step = max - min > 20 ? 1 : 0.01): NumberParam => ({
  kind: "number",
  value,
  min,
  max,
  step,
});
export const angle = (value: number): AngleParam => ({ kind: "angle", value });
export const bool = (value: boolean): BoolParam => ({ kind: "bool", value });
export const text = (value: string): TextParam => ({ kind: "text", value });
export const choice = <const T extends readonly string[]>(options: T, value: T[number]): ChoiceParam<T[number]> => ({
  kind: "choice",
  value,
  options,
});

export const valuesOf = <S extends Params>(params: S): Values<S> =>
  Object.fromEntries(Object.entries(params).map(([key, param]) => [key, param.value])) as Values<S>;

export type Group = "impact" | "particles" | "smoke" | "lines" | "glints" | "symbols";

export interface Effect<S extends Params = Params> {
  name: string;
  group: Group;
  /** One line: what it looks like and how it leaves. */
  about: string;
  params: S;
  /** Starts the effect at a point on the page. It draws through stage.add. */
  spawn(stage: Stage, x: number, y: number, options: Values<S>): void;
}

/** Declares an effect, so its settings are typed from its params. */
export const defineEffect = <S extends Params>(effect: Effect<S>): Effect<S> => effect;

/** The settings every effect takes (CommonOptions), described the same way so a gallery can build controls for them. */
export const commonParams = {
  scale: num(1, 0.25, 3),
  rotate: angle(0),
  rate: num(1, 0.1, 3),
  opacity: num(1, 0.1, 1),
  weight: num(1, 0.4, 3),
};
