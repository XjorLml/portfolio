"use client";

import { useEffect, useRef, useState } from "react";
import { Arrow } from "@/components/arrow";

/**
 * The Projects deck. One preview is on top and the others are tucked behind
 * it, drawn as card edges (globals.css). Prev and Next deal through them and
 * wrap around. Nothing slides: the top card changes at once.
 *
 * The previews are rendered on the server and all of them stay in the page.
 * Which one is on top is one attribute, and CSS hides the rest only where
 * scripting is on. With scripting off every preview is listed and the
 * controls are not shown.
 */
export function ProjectDeck({ names, cards }: { names: string[]; cards: React.ReactNode[] }) {
  const [top, setTop] = useState(0);
  const [said, setSaid] = useState("");
  const deck = useRef<HTMLDivElement>(null);
  /** Whether a button has been pressed yet: the page does not scroll on its own when it loads. */
  const moved = useRef(false);
  const count = names.length;
  const at = (index: number) => (index + count) % count;

  // A card taller than the screen would leave the reader at its foot after a
  // move: bring its top back under the header.
  useEffect(() => {
    const box = deck.current;
    if (!moved.current || !box) return;
    const header = document.querySelector(".site-header")?.getBoundingClientRect().bottom ?? 0;
    if (box.getBoundingClientRect().top < header) box.scrollIntoView({ block: "start" });
  }, [top]);

  function move(step: -1 | 1) {
    const next = at(top + step);
    moved.current = true;
    setTop(next);
    setSaid(`Project ${next + 1} of ${count}: ${names[next]}`);
  }

  // One project is not a deck.
  if (count < 2) return <div className="projects">{cards}</div>;

  const before = names[at(top - 1)];
  const after = names[at(top + 1)];

  return (
    <>
      <div className="projects deck" ref={deck} data-behind={Math.min(2, count - 1)}>
        {cards.map((card, index) => (
          <div className="deck-slot" key={names[index]} data-top={index === top ? "" : undefined}>
            {card}
          </div>
        ))}
      </div>
      {/* Each button says which project it brings up. The name shows from 46rem and is always in the label.
          The label starts with the word on the button, so someone who speaks a command can say what they see. */}
      <p className="deck-ctl" data-requires-js>
        <rx-link>
          <button type="button" className="pill" onClick={() => move(-1)} aria-label={`Prev: ${before}`}>
            <Arrow to="left" />
            {/* One span, so the pill's gap falls beside the arrow and not before the colon. */}
            <span>
              Prev<span className="deck-name">: {before}</span>
            </span>
          </button>
        </rx-link>
        <rx-link>
          <button type="button" className="pill" onClick={() => move(1)} aria-label={`Next: ${after}`}>
            <span>
              Next<span className="deck-name">: {after}</span>
            </span>
            <Arrow to="right" />
          </button>
        </rx-link>
      </p>
      <p className="sr-only" aria-live="polite">
        {said}
      </p>
    </>
  );
}
