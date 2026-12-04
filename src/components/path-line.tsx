import type { PathLine as PathLineData } from "@/content";

/** "what goes wrong → what happens instead", in mono. */
export function PathLine({ line }: { line: PathLineData }) {
  return (
    <p className="font-mono text-meta">
      <span className="text-muted">{line.from}</span>{" "}
      <span className="text-accent" aria-hidden="true">
        →
      </span>
      <span className="sr-only">, then</span>{" "}
      <span className="text-ink">{line.to}</span>
    </p>
  );
}
