"use client";

import { useLayoutEffect, useSyncExternalStore } from "react";
import { THEME_COLOR, THEME_EVENT, THEME_KEY } from "@/lib/theme";

function watchTheme(changed: () => void) {
  window.addEventListener(THEME_EVENT, changed);
  return () => window.removeEventListener(THEME_EVENT, changed);
}
const isDark = () => document.documentElement.getAttribute("data-theme") === "dark";

/** The browser's own bars take the page's colour, so they follow the theme too (see app/layout.tsx). */
function paintBrowserBars() {
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", isDark() ? THEME_COLOR.dark : THEME_COLOR.light);
}

/**
 * The theme button: a sun while the page is light, a moon while it is dark,
 * and pressed while it is dark. The theme changes at once; the reaction only
 * decorates the press. Which icon shows is CSS (globals.css), read from the
 * same attribute as the colours, so it is right before the script runs.
 */
export function ThemeToggle() {
  const dark = useSyncExternalStore(watchTheme, isDark, () => false);

  // React's dev-only Strict Mode remount can reset the attribute the head script set. No-op in production.
  useLayoutEffect(() => {
    try {
      if (sessionStorage.getItem(THEME_KEY) === "dark" && !isDark()) {
        document.documentElement.setAttribute("data-theme", "dark");
        window.dispatchEvent(new Event(THEME_EVENT));
      }
    } catch {
      // Storage can be unavailable (private mode). The page stays light.
    }
    // A reload in the dark theme arrives with the light colour in the tag.
    paintBrowserBars();
    return watchTheme(paintBrowserBars);
  }, []);

  function toggle() {
    const next = isDark() ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      sessionStorage.setItem(THEME_KEY, next);
    } catch {
      // The switch still applies to this page.
    }
    window.dispatchEvent(new Event(THEME_EVENT));
  }

  return (
    <rx-link data-requires-js>
      <button
        type="button"
        className="icon-btn"
        onClick={toggle}
        data-theme-toggle
        aria-label="Dark theme"
        aria-pressed={dark}
      >
        <svg className="i-sun" viewBox="0 0 20 20" aria-hidden="true">
          <circle cx="10" cy="10" r="3.4" />
          <path d="M10 1.75v2M10 16.25v2M1.75 10h2M16.25 10h2M4.2 4.2l1.4 1.4M14.4 14.4l1.4 1.4M4.2 15.8l1.4-1.4M14.4 5.6l1.4-1.4" />
        </svg>
        <svg className="i-moon" viewBox="0 0 20 20" aria-hidden="true">
          <path d="M16.6 12.1A7 7 0 0 1 7.9 3.4a7 7 0 1 0 8.7 8.7Z" fill="currentColor" />
        </svg>
      </button>
    </rx-link>
  );
}
