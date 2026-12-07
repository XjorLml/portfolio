"use client";

import { useLayoutEffect } from "react";
import { THEME_EVENT, THEME_KEY } from "@/lib/theme";

/** The half-moon button. The theme changes at once; the reaction only decorates the press. */
export function ThemeToggle() {
  // React's dev-only Strict Mode remount can reset the attribute the head script set. No-op in production.
  useLayoutEffect(() => {
    try {
      if (sessionStorage.getItem(THEME_KEY) === "dark") {
        document.documentElement.setAttribute("data-theme", "dark");
      }
    } catch {
      // Storage can be unavailable (private mode). The page stays light.
    }
  }, []);

  function toggle() {
    const root = document.documentElement;
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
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
        aria-label="Switch between light and dark theme"
      >
        <svg viewBox="0 0 20 20" aria-hidden="true">
          <circle cx="10" cy="10" r="7" fill="none" stroke="currentColor" strokeWidth="2.2" />
          <path d="M10 3a7 7 0 0 1 0 14Z" fill="currentColor" />
        </svg>
      </button>
    </rx-link>
  );
}
