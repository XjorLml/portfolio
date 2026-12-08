import { defaultPalette, type Palette } from "./engine";

/** Ready-made colours. Pass one to createVfx({ palette }), or set vfx.palette at any time. */
export const palettes: Record<string, Palette> = {
  /** The colours of Sakuga VFX: white, lavender and one pink. */
  sakura: defaultPalette,
  /** The same, for a dark page. */
  night: { fill: "#252250", shade: "#4f48c4", line: "#aaa5ff", accent: "#ff74b4", ink: "#ffffff", paper: "#14122b" },
  /** Black and white, like a printed page. */
  ink: { fill: "#ffffff", shade: "#c8c8c8", line: "#111111", accent: "#111111", ink: "#111111", paper: "#ffffff" },
  ember: { fill: "#fff3cf", shade: "#ffb347", line: "#8a2c0d", accent: "#ff4d2e", ink: "#3b1206", paper: "#fff3cf" },
  mint: { fill: "#f4fffb", shade: "#9be8cf", line: "#0f7a64", accent: "#ffb300", ink: "#083b33", paper: "#ffffff" },
  neon: { fill: "#0b1020", shade: "#2b3a8f", line: "#5ef2ff", accent: "#ff3df2", ink: "#eaffff", paper: "#0b1020" },
};

/**
 * Resolves any CSS colour to what the browser would paint, so a palette can
 * follow the page's own variables: cssColor("var(--accent)"). A canvas cannot
 * read CSS variables itself. Call it again when the theme changes.
 */
export function cssColor(value: string, el: Element = document.body): string {
  const probe = document.createElement("i");
  probe.style.cssText = "position:absolute;visibility:hidden";
  probe.style.color = value;
  el.append(probe);
  const color = getComputedStyle(probe).color;
  probe.remove();
  return color;
}
