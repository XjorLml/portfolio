import type { Vfx } from "@/vfx";

/**
 * The site's one effects engine (src/vfx), once it has loaded.
 *
 * The engine and the reactions built on it arrive after the page is usable
 * (see components/reactions.tsx), so nothing here imports them: this file is
 * only the place they are left for the rest of the site to find. Before that,
 * and with scripting off, there is no engine and every control still works.
 */
let current: Vfx | undefined;

declare global {
  interface Window {
    /** The same engine, so a test can stop its clock and step a reaction: vfx.paused = true; vfx.advance(0.1). */
    vfx?: Vfx;
  }
}

export const getVfx = (): Vfx | undefined => current;

export function setVfx(vfx: Vfx): void {
  current = vfx;
  window.vfx = vfx;
}

/** A delay on the engine's clock when there is one, so a test can step it. */
export function later(ms: number, run: () => void): void {
  if (current) current.later(ms, run);
  else setTimeout(run, ms);
}
