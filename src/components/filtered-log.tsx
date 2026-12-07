"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";
import type { Tag } from "@/content";

type Choice = "all" | Tag;

const choices: { value: Choice; label: string }[] = [
  { value: "all", label: "All" },
  { value: "added", label: "Added" },
  { value: "changed", label: "Changed" },
  { value: "fixed", label: "Fixed" },
  { value: "security", label: "Security" },
];

/**
 * The Experience log with a tag filter above it.
 *
 * The filter is the Sakuga tabs component, loaded as a plain script. The log
 * itself is rendered on the server and never changes: the chosen tag is one
 * attribute on it, and CSS hides the rest (see globals.css). So with scripting
 * off, or before the script arrives, the whole log is there and there is
 * simply no filter.
 */
export function FilteredLog({
  counts,
  children,
}: {
  counts: Record<Choice, number>;
  children: React.ReactNode;
}) {
  const tabs = useRef<HTMLElement>(null);
  const [choice, setChoice] = useState<Choice>("all");

  useEffect(() => {
    const element = tabs.current;
    if (!element) return;
    const onChange = (event: Event) => {
      const index = (event as CustomEvent<{ index: number }>).detail?.index ?? 0;
      setChoice(choices[index]?.value ?? "all");
    };
    element.addEventListener("change", onChange);
    return () => element.removeEventListener("change", onChange);
  }, []);

  const label = choices.find((item) => item.value === choice)?.label;

  return (
    <>
      <Script src="/sakuga-vfx/tabs.js" strategy="afterInteractive" />
      <div className="log-filter" data-requires-js>
        <sakuga-tabs ref={tabs} label="Filter entries by tag">
          {choices.map((item) => (
            <option key={item.value}>{item.label}</option>
          ))}
        </sakuga-tabs>
        <p className="said" aria-live="polite">
          {choice === "all" ? `${counts.all} entries` : `${counts[choice]} tagged ${label}`}
        </p>
      </div>
      <div className="log" data-filter={choice}>
        {children}
      </div>
    </>
  );
}
