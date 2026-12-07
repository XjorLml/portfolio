"use client";

import Script from "next/script";
import { THEME_EVENT } from "@/lib/theme";
import { defineReactions, syncPalette } from "@/reactions/elements";
import { getFx } from "@/reactions/sakuga";

let started = false;

/** Runs once the Sakuga core is on the page. */
function start() {
  const fx = getFx();
  if (!fx || started) return;
  started = true;
  defineReactions(fx);
  syncPalette(fx);
  window.addEventListener(THEME_EVENT, () => syncPalette(fx));
}

/**
 * Loads the Sakuga VFX button (and with it the shared core) as a plain script,
 * after the page is usable, then defines the site's own reactions on top.
 * Nothing on the page waits for this: without it, every control still works
 * and simply does not react.
 */
export function Reactions() {
  return <Script src="/sakuga-vfx/button.js" strategy="afterInteractive" onReady={start} />;
}
