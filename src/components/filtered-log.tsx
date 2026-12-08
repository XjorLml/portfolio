"use client";

import { useState } from "react";
import { Tabs } from "@/components/tabs";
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
 * The filter is a row of tabs. The log itself is rendered on the server and
 * never changes: the chosen tag is one attribute on it, and CSS hides the
 * rest (see globals.css). So with scripting off the whole log is there and
 * there is simply no filter.
 */
export function FilteredLog({
  counts,
  children,
}: {
  counts: Record<Choice, number>;
  children: React.ReactNode;
}) {
  const [choice, setChoice] = useState<Choice>("all");

  const label = choices.find((item) => item.value === choice)?.label;

  return (
    <>
      <div className="log-filter" data-requires-js>
        <Tabs
          label="Filter entries by tag"
          options={choices.map((item) => item.label)}
          selected={choices.findIndex((item) => item.value === choice)}
          onSelect={(index) => setChoice(choices[index]?.value ?? "all")}
        />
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
