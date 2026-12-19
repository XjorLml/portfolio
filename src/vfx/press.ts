import type { Engine } from "./engine";
import { Spring } from "./math";

export interface PressOptions {
  /** How flat it goes while held: 1 is not at all. */
  low?: number;
  /** How much wider it gets as it flattens. */
  wide?: number;
  stiffness?: number;
  damping?: number;
}

export interface Press {
  /** Flattening: 1 at rest. */
  readonly squash: Spring;
  /** Overall size: 1 at rest. */
  readonly pop: Spring;
  /** Degrees: 0 at rest. */
  readonly tilt: Spring;
  /** Pixels sideways: 0 at rest. */
  readonly shift: Spring;
  /** Knocks the springs off their rest, so the control jumps and settles. */
  kick(to: { squash?: number; pop?: number; tilt?: number; shift?: number }): void;
  dispose(): void;
}

/**
 * Makes a control squash flat while it is held and overshoot when let go.
 * Held means a pointer on it, or the key that presses it: Enter, and Space
 * on a button. It moves the element with the `scale`, `rotate` and `translate` properties,
 * so a `transform` of the element's own is left alone. Under
 * prefers-reduced-motion it does nothing.
 */
export function press(vfx: Engine, el: HTMLElement, options: PressOptions = {}): Press {
  const { low = 0.82, wide = 0.55, stiffness = 520, damping = 15 } = options;
  const squash = new Spring(1, stiffness, damping);
  const pop = new Spring(1, 300, 12);
  const tilt = new Spring(0, 260, 10);
  const shift = new Spring(0, 600, 14);
  let stop: (() => void) | null = null;

  const frame = (dt: number) => {
    const y = squash.step(dt);
    const size = pop.step(dt);
    const turn = tilt.step(dt);
    const aside = shift.step(dt);
    const still = squash.still && pop.still && Math.abs(turn) < 0.02 && tilt.still && shift.still;
    el.style.scale = still ? "" : `${(1 + (1 - y) * wide) * size} ${y * size}`;
    el.style.rotate = still ? "" : `${turn}deg`;
    el.style.translate = still ? "" : `${aside}px 0`;
    // The frame callback only runs while something is moving.
    if (still) {
      stop?.();
      stop = null;
    }
  };
  const wake = () => {
    if (!vfx.calm) stop ??= vfx.frame(frame);
  };

  const down = () => {
    if ((el as HTMLButtonElement).disabled) return;
    squash.to = low;
    wake();
  };
  const up = () => {
    squash.to = 1;
    wake();
  };
  // The keyboard holds it too: Enter presses anything, Space presses a button.
  const keyDown = (event: KeyboardEvent) => {
    if (event.repeat) return;
    if (event.key === "Enter" || (event.key === " " && el.matches("button, [role='button']"))) down();
  };
  const releases = ["pointerup", "pointerleave", "pointercancel", "blur", "keyup"];
  el.addEventListener("pointerdown", down);
  el.addEventListener("keydown", keyDown);
  for (const type of releases) el.addEventListener(type, up);

  return {
    squash,
    pop,
    tilt,
    shift,
    kick(to) {
      if (vfx.calm) return;
      if (to.squash !== undefined) squash.x = to.squash;
      if (to.pop !== undefined) pop.x = to.pop;
      if (to.tilt !== undefined) tilt.x = to.tilt;
      if (to.shift !== undefined) shift.x = to.shift;
      wake();
    },
    dispose() {
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("keydown", keyDown);
      for (const type of releases) el.removeEventListener(type, up);
      stop?.();
      stop = null;
      el.style.scale = el.style.rotate = el.style.translate = "";
    },
  };
}
