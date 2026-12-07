"use client";

import { useRef, useState } from "react";
import type { PathLine as PathLineData } from "@/content";
import type { RxPathElement } from "@/reactions/elements";
import { later } from "@/reactions/sakuga";

/**
 * A path line: what goes wrong, the arrow, what happens instead.
 *
 * The arrow is a button that plays the line as a short cut. The state changes
 * at once (the problem is struck through and the outcome highlighted, for a
 * moment), and the reaction only decorates it. With scripting off the line
 * reads the same and the button is not shown.
 */
export function PathLine({ line, layout }: { line: PathLineData; layout: "stack" | "row" }) {
  const element = useRef<HTMLElement>(null);
  const run = useRef(0);
  const [playing, setPlaying] = useState(false);

  function play() {
    const mine = ++run.current;
    setPlaying(true);
    later(1600, () => {
      if (mine === run.current) setPlaying(false);
    });
    (element.current as Partial<RxPathElement> | null)?.play?.();
  }

  return (
    <rx-path ref={element} className={`path ${layout}${playing ? " is-playing" : ""}`} word={line.word}>
      <span className="from">{line.from}</span>
      <button
        type="button"
        className="cut-btn"
        onClick={play}
        aria-label="Play this line as a short animation"
        data-requires-js
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4.5 6.5h15L12 19.5z" />
        </svg>
      </button>
      <span className="sr-only">, then </span>
      <span className="to">
        <span>{line.to}</span>
      </span>
    </rx-path>
  );
}
