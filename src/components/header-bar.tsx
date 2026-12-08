"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { land } from "@/reactions/land";
import { ThemeToggle } from "./theme-toggle";

/** `home` marks the link to the top of the page, which is drawn as a house on a phone. */
export type Section = { id: string; label: string; home?: boolean };

/**
 * Which section of the one page the reader is in: the one that crosses a
 * line just under the header. Home is the hero. A part of the page with no
 * link of its own (the stack) marks nothing. This is a state, not an animation. Two
 * cases need more than that:
 *
 * - The last section is short, so on a tall window the page runs out before
 *   its top reaches the header. At the end of the page the last one is it.
 * - A pressed link is marked at once and held until the scroll settles, so
 *   the links in between don't light up on the way. When it settles, the
 *   section's heading gets a small reaction (reactions/land.ts), so the eye
 *   finds where the jump ended.
 */
function useSectionInView(sectionIds: string, active: boolean): string | null {
  const [here, setHere] = useState<string | null>(null);

  useEffect(() => {
    if (!active) return;
    const ids = sectionIds.split(",").filter(Boolean);
    const header = document.querySelector<HTMLElement>(".site-header");
    let queued = false;
    let held: string | null = null;
    let timer = 0;
    let still = 0;

    const look = () => {
      queued = false;
      const line = (header?.getBoundingClientRect().bottom ?? 0) + 64;
      const atEnd =
        window.scrollY > 0 &&
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const under = ids.filter((id) => {
        // Home has no element of its own id: the hero stands for it.
        const part = document.getElementById(id) ?? document.querySelector(`[data-nav="${id}"]`);
        const box = part?.getBoundingClientRect();
        return box !== undefined && box.top <= line && box.bottom > line;
      });
      setHere(held ?? (atEnd ? ids.at(-1) : under.at(-1)) ?? null);
    };
    const queue = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(look);
    };
    const release = () => {
      if (!held) return;
      const id = held;
      held = null;
      window.clearTimeout(timer);
      window.clearTimeout(still);
      queue();
      land(id);
    };
    // Any link to a section holds it: the nav, and any other link that jumps to one.
    const onClick = (event: MouseEvent) => {
      const link = event.target instanceof Element ? event.target.closest('a[href^="#"]') : null;
      if (!link) return;
      const id = (link.getAttribute("href") ?? "").slice(1);
      window.clearTimeout(timer);
      window.clearTimeout(still);
      if (ids.includes(id)) {
        held = id;
        timer = window.setTimeout(release, 1500); // for browsers without scrollend
        // Already there, so nothing will scroll and no scrollend will come.
        const from = window.scrollY;
        still = window.setTimeout(() => {
          if (held === id && window.scrollY === from) release();
        }, 160);
        setHere(id);
      } else {
        held = null;
        queue();
      }
    };

    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("scrollend", release);
    window.addEventListener("resize", queue);
    document.addEventListener("click", onClick);
    queue();
    return () => {
      window.removeEventListener("scroll", queue);
      window.removeEventListener("scrollend", release);
      window.removeEventListener("resize", queue);
      document.removeEventListener("click", onClick);
      window.clearTimeout(timer);
      window.clearTimeout(still);
    };
  }, [sectionIds, active]);

  return active ? here : null;
}

/**
 * The name, the nav and the theme button.
 *
 * On the one page the section links are plain in-page anchors, so the browser
 * does the jump itself: it scrolls smoothly (at once under reduced motion),
 * moves focus, and works with scripting off. From any other page they are
 * router links back to the page and its section.
 */
export function HeaderBar({ name, sections }: { name: string; sections: Section[] }) {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const here = useSectionInView(sections.map((section) => section.id).join(","), onHome);

  return (
    <div className="bar">
      {onHome ? (
        <a className="brand" href="#top">
          {name}
        </a>
      ) : (
        <Link className="brand" href="/">
          {name}
        </Link>
      )}

      <nav className="nav" aria-label="Main">
        {sections.map(({ id, label, home }) => {
          // Home: a drawn house on a phone, the word when there is room (globals.css). The word is always read out.
          const inside = home ? (
            <>
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="M3.5 9.5 10 4l6.5 5.5M5.5 8.25V16h9V8.25" />
              </svg>
              <span className="nav-word">{label}</span>
            </>
          ) : (
            label
          );
          return (
            // Keyed by page as well, so the reaction wrapper is rebuilt around the new link.
            <rx-link key={`${id}-${onHome ? "here" : "away"}`} className={home ? "nav-home" : undefined}>
              {onHome ? (
                <a className="pill" href={`#${id}`} aria-current={here === id ? "location" : undefined}>
                  {inside}
                </a>
              ) : (
                <Link className="pill" href={home ? "/" : `/#${id}`}>
                  {inside}
                </Link>
              )}
            </rx-link>
          );
        })}
      </nav>

      <ThemeToggle />
    </div>
  );
}
