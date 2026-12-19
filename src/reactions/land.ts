import { getVfx } from "./vfx";

/**
 * A jump to a section has settled: three wedges fly off the end of the
 * section's heading, so the eye finds where it landed. It belongs to the
 * press that started the jump, and ordinary scrolling never plays it.
 *
 * Decoration only. The nav already marks the section, so nothing is lost
 * before the effects load, under reduced motion, or when the heading has
 * ended up out of view.
 */
export function land(sectionId: string): void {
  const vfx = getVfx();
  // A section's own heading. The top of the page has none, so Home plays nothing.
  const title = document.getElementById(sectionId)?.querySelector(":scope > h2");
  if (!vfx || !title) return;

  // The words are measured, not the box: a plain heading is as wide as its column.
  const words = document.createRange();
  words.selectNodeContents(title);
  const box = words.getBoundingClientRect();
  const pad = parseFloat(getComputedStyle(title).paddingRight) || 0;
  const header = document.querySelector(".site-header")?.getBoundingClientRect().bottom ?? 0;
  if (box.top < header || box.bottom > window.innerHeight) return;

  vfx.play(
    "ticks",
    { x: box.right + pad + window.scrollX + 4, y: box.top + window.scrollY - 2 },
    { dir: -0.8, gap: 6, length: 20, fan: 0.4, life: 0.55 },
  );
}
