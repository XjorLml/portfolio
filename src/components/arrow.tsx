const paths = {
  "up-right": "M5.5 14.5l9-9M7.25 5.5h7.25v7.25",
  down: "M10 3.5v13M4.75 11.25 10 16.5l5.25-5.25",
  up: "M10 16.5v-13M4.75 8.75 10 3.5l5.25 5.25",
  left: "M16.5 10h-13M8.75 4.75 3.5 10l5.25 5.25",
  right: "M3.5 10h13M11.25 4.75 16.5 10l-5.25 5.25",
} as const;

/**
 * The one drawn arrow, turned for each use: up-right for a link that leaves
 * the site, down and up for a jump within the page, left and right for a
 * step through the Projects deck. It is drawn, not typed,
 * so it looks the same in every font. Decoration only: the words beside it
 * say where the link goes.
 */
export function Arrow({ to }: { to: keyof typeof paths }) {
  return (
    <svg className="arr" viewBox="0 0 20 20" aria-hidden="true">
      <path d={paths[to]} />
    </svg>
  );
}
