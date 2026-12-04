"use client";

import { useLayoutEffect } from "react";

const KEY = "theme";

/** Runs in <head> before first paint, so a saved theme never flashes. */
export const themeScript = `(function(){try{var t=localStorage.getItem("${KEY}");if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;

function currentTheme(): "light" | "dark" {
  const set = document.documentElement.getAttribute("data-theme");
  if (set === "light" || set === "dark") return set;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function ThemeToggle() {
  // React's dev-only Strict Mode remount clears the attribute the head script set. No-op in production.
  useLayoutEffect(() => {
    const saved = localStorage.getItem(KEY);
    if (saved === "light" || saved === "dark") {
      document.documentElement.setAttribute("data-theme", saved);
    }
  }, []);

  function toggle() {
    const next = currentTheme() === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem(KEY, next);
    } catch {
      // Storage can be unavailable (private mode). The switch still applies to this page.
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      data-theme-toggle
      className="-m-2 grid size-10 place-items-center rounded-full text-muted transition-colors duration-150 hover:text-ink"
    >
      <svg aria-hidden="true" viewBox="0 0 20 20" className="size-[18px]">
        <circle cx="10" cy="10" r="7.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M10 2.75a7.25 7.25 0 0 1 0 14.5Z" fill="currentColor" />
      </svg>
      <span className="sr-only">Switch between light and dark theme</span>
    </button>
  );
}
