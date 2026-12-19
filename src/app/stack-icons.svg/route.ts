import { slugify, stackIcons } from "@/content";

/**
 * Every icon of the Stack carousel in one file, each as a symbol a tile
 * points to. The page then carries a short reference per tile, not the
 * drawings themselves, and the browser keeps the file. Reads only build-time
 * content, so it is prerendered as a static file.
 */
export function GET() {
  const symbols = Object.entries(stackIcons)
    .map(([name, d]) => `<symbol id="${slugify(name)}" viewBox="0 0 24 24"><path d="${d}"/></symbol>`)
    .join("");
  return new Response(`<svg xmlns="http://www.w3.org/2000/svg">${symbols}</svg>\n`, {
    headers: { "Content-Type": "image/svg+xml; charset=utf-8" },
  });
}
