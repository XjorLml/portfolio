import type { Tag as TagName } from "@/content";

const colour: Record<TagName, string> = {
  added: "text-tag-added",
  changed: "text-tag-changed",
  fixed: "text-tag-fixed",
  security: "text-tag-security",
};

/** A changelog tag. Always shows its word, so colour is never the only signal. */
export function Tag({ name }: { name: TagName }) {
  return (
    <span className={`font-mono text-meta font-medium uppercase tracking-wide ${colour[name]}`}>
      {name}
    </span>
  );
}
