"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const STILL = "(prefers-reduced-motion: reduce)";
/** Pixels a second: slow enough to read a name as it passes. */
const SPEED = 28;

function watchStill(changed: () => void) {
  const query = window.matchMedia(STILL);
  query.addEventListener("change", changed);
  return () => query.removeEventListener("change", changed);
}
const never = () => () => {};

/**
 * The Stack strip's behaviour. The strip itself is a native sideways
 * scroller rendered on the server, so everything here is extra:
 *
 * - It drifts on its own, looping onto the second copy of the groups, and
 *   waits while the pointer or the keyboard is on it.
 * - A pause button stops the drift. Its label names what a press will do.
 * - Two arrows move it most of a screen at a time.
 *
 * Under reduced motion nothing drifts: the pause button goes, and the arrows
 * step without a glide and stop at the ends. With scripting off the controls
 * are not shown and the strip scrolls like any other.
 */
export function StackCarousel({ label, children }: { label: string; children: React.ReactNode }) {
  const view = useRef<HTMLDivElement>(null);
  /** What the frame loop and the buttons share. None of it is drawn, so it is not state. */
  const run = useRef({ loop: 0, x: 0, wait: 0, held: false, paused: false });
  const live = useSyncExternalStore(
    never,
    () => true,
    () => false,
  );
  const still = useSyncExternalStore(
    watchStill,
    () => window.matchMedia(STILL).matches,
    () => true,
  );
  const drift = live && !still;
  const [paused, setPaused] = useState(false);
  const [ends, setEnds] = useState({ start: true, end: false });

  useEffect(() => {
    const box = view.current;
    const track = box?.firstElementChild;
    if (!box || !track) return;
    const state = run.current;

    // The second copy starts one loop along from the first.
    const measure = () => {
      const first = track.querySelector(".stk-group");
      const copy = track.querySelector(".stk-clone");
      state.loop =
        drift && first && copy ? copy.getBoundingClientRect().left - first.getBoundingClientRect().left : 0;
      state.x = box.scrollLeft;
      atEnds();
    };
    const atEnds = () => {
      const start = box.scrollLeft <= 1;
      const end = box.scrollLeft >= box.scrollWidth - box.clientWidth - 1;
      setEnds((was) => (was.start === start && was.end === end ? was : { start, end }));
    };

    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      // Paused, waited on, mid-step, or moved by the reader: follow, don't lead.
      if (state.paused || state.held || now < state.wait || !state.loop || Math.abs(box.scrollLeft - state.x) > 2) {
        state.x = box.scrollLeft;
        return;
      }
      state.x += SPEED * dt;
      if (state.x >= state.loop) state.x -= state.loop;
      box.scrollLeft = state.x;
    };

    // Sizes change when the font arrives and when the window does. The first
    // report comes as soon as the watch starts.
    const watch = new ResizeObserver(measure);
    watch.observe(box);
    watch.observe(track);
    box.addEventListener("scroll", atEnds, { passive: true });
    if (drift) frame = requestAnimationFrame(tick);
    return () => {
      watch.disconnect();
      box.removeEventListener("scroll", atEnds);
      cancelAnimationFrame(frame);
    };
  }, [drift]);

  function hold(held: boolean) {
    run.current.held = held;
  }

  function pause() {
    run.current.paused = !paused;
    setPaused(!paused);
  }

  function move(direction: -1 | 1) {
    const box = view.current;
    if (!box) return;
    const state = run.current;
    const step = Math.max(160, box.clientWidth * 0.8);
    if (drift && state.loop) {
      // Step across the join without a visible jump, then let the step finish before drifting again.
      if (direction < 0 && box.scrollLeft < step) box.scrollLeft += state.loop;
      if (direction > 0 && box.scrollLeft + step > box.scrollWidth - box.clientWidth) box.scrollLeft -= state.loop;
      state.wait = performance.now() + 1200;
    }
    box.scrollBy({ left: direction * step, behavior: still ? "instant" : "smooth" });
  }

  return (
    <>
      <div className="stk-head">
        <h2 className="sec-title" id="h-stack">
          Stack
        </h2>
        <p className="stk-ctl" data-requires-js>
          {drift && (
            <rx-link>
              {/* The label names the action, so there is no aria-pressed to say it twice. */}
              <button
                type="button"
                className="icon-btn"
                onClick={pause}
                aria-label={paused ? "Play the carousel" : "Pause the carousel"}
              >
                <svg viewBox="0 0 20 20" aria-hidden="true">
                  {paused ? <path className="solid" d="M7.5 5l7 5-7 5Z" /> : <path d="M7 5v10M13 5v10" />}
                </svg>
              </button>
            </rx-link>
          )}
          <rx-link>
            <button
              type="button"
              className="icon-btn"
              onClick={() => move(-1)}
              disabled={!drift && ends.start}
              aria-label="Show earlier items"
            >
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="M12 5l-5 5 5 5" />
              </svg>
            </button>
          </rx-link>
          <rx-link>
            <button
              type="button"
              className="icon-btn"
              onClick={() => move(1)}
              disabled={!drift && ends.end}
              aria-label="Show later items"
            >
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="M8 5l5 5-5 5" />
              </svg>
            </button>
          </rx-link>
        </p>
      </div>
      <div
        ref={view}
        className="stk-view"
        role="group"
        aria-label={label}
        tabIndex={0}
        data-live={live ? "" : undefined}
        data-drift={drift ? "" : undefined}
        onPointerEnter={() => hold(true)}
        onPointerLeave={() => hold(false)}
        onFocus={() => hold(true)}
        onBlur={() => hold(false)}
      >
        <ul className="stk-track">{children}</ul>
      </div>
    </>
  );
}
