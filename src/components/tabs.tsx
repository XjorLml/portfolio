"use client";

import { useLayoutEffect, useRef } from "react";
import { tabSlide, type TabSlide } from "@/reactions/tab-slide";

/**
 * A row of tabs with one raised. The tabs are real buttons, and which one is
 * selected is the caller's state, so the row works as soon as the page does.
 * The raised tab slides and lands with a reaction (reactions/tab-slide.ts),
 * which only decorates the change.
 */
export function Tabs({
  label,
  options,
  selected,
  onSelect,
}: {
  label: string;
  options: string[];
  selected: number;
  onSelect: (index: number) => void;
}) {
  const row = useRef<HTMLDivElement>(null);
  const indicator = useRef<HTMLSpanElement>(null);
  const slide = useRef<TabSlide | null>(null);

  const current = () => row.current?.querySelector<HTMLElement>('[aria-selected="true"]') ?? null;

  useLayoutEffect(() => {
    if (!row.current || !indicator.current) return;
    const made = (slide.current = tabSlide(indicator.current));
    // The tabs change width when the font arrives and when the row wraps its container.
    const watch = new ResizeObserver(() => {
      const tab = current();
      if (tab) made.go(tab, true);
    });
    watch.observe(row.current);
    return () => {
      watch.disconnect();
      made.dispose();
      slide.current = null;
    };
  }, []);

  useLayoutEffect(() => {
    const tab = current();
    if (tab) slide.current?.go(tab);
  }, [selected]);

  function onKeyDown(event: React.KeyboardEvent, index: number) {
    const last = options.length - 1;
    const next = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    onSelect(next);
    row.current?.querySelectorAll<HTMLElement>('[role="tab"]')[next]?.focus();
  }

  return (
    <div className="tabs" role="tablist" aria-label={label} ref={row}>
      <span className="tabs-ind" ref={indicator} aria-hidden="true" />
      {options.map((option, index) => (
        <button
          key={option}
          type="button"
          role="tab"
          aria-selected={index === selected}
          tabIndex={index === selected ? 0 : -1}
          onClick={() => onSelect(index)}
          onKeyDown={(event) => onKeyDown(event, index)}
          // The tab reserves the width of this label in bold (globals.css), so choosing one moves nothing.
          data-label={option}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
