"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ThemeToggle } from "./theme-toggle";

export type Section = { id: string; label: string };

/**
 * Which section of the one page the reader is in: the last one whose top has
 * passed under the header. This is a state, not an animation. Two cases need
 * more than that:
 *
 * - The last section is short, so on a tall window the page runs out before
 *   its top reaches the header. At the end of the page the last one is it.
 * - A pressed link is marked at once and held until the scroll settles, so
 *   the links in between don't light up on the way.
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

    const look = () => {
      queued = false;
      const line = (header?.getBoundingClientRect().bottom ?? 0) + 64;
      const atEnd =
        window.scrollY > 0 &&
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const passed = ids.filter((id) => {
        const section = document.getElementById(id);
        return section !== null && section.getBoundingClientRect().top <= line;
      });
      setHere(held ?? (atEnd ? ids.at(-1) : passed.at(-1)) ?? null);
    };
    const queue = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(look);
    };
    const release = () => {
      if (!held) return;
      held = null;
      window.clearTimeout(timer);
      queue();
    };
    // Any link to a section holds it: the nav, and "Full experience" in the hero.
    const onClick = (event: MouseEvent) => {
      const link = event.target instanceof Element ? event.target.closest('a[href^="#"]') : null;
      if (!link) return;
      const id = (link.getAttribute("href") ?? "").slice(1);
      window.clearTimeout(timer);
      if (ids.includes(id)) {
        held = id;
        timer = window.setTimeout(release, 1500); // for browsers without scrollend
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
        {sections.map(({ id, label }) => (
          // Keyed by page as well, so the reaction wrapper is rebuilt around the new link.
          <rx-link key={`${id}-${onHome ? "here" : "away"}`}>
            {onHome ? (
              <a className="pill" href={`#${id}`} aria-current={here === id ? "location" : undefined}>
                {label}
              </a>
            ) : (
              <Link className="pill" href={`/#${id}`}>
                {label}
              </Link>
            )}
          </rx-link>
        ))}
        <rx-link>
          <Link className="pill" href="/resume" aria-current={pathname === "/resume" ? "page" : undefined}>
            Résumé
          </Link>
        </rx-link>
      </nav>

      <ThemeToggle />
    </div>
  );
}
