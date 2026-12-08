"use client";

import { useEffect } from "react";

/**
 * Loads the effects (src/vfx) and the site's reactions built on them, after
 * the page is usable and as a file of their own. Nothing on the page waits
 * for this: without it, every control still works and simply does not react.
 */
export function Reactions() {
  useEffect(() => {
    void import("@/reactions/elements").then(({ startReactions }) => startReactions());
  }, []);
  return null;
}
