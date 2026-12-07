import type { Tag as TagName } from "@/content";

const word: Record<TagName, string> = {
  added: "Added",
  changed: "Changed",
  fixed: "Fixed",
  security: "Security",
};

/** A changelog tag. Tags are told apart by fill, and the word always shows, so fill is never the only signal. */
export function Tag({ name }: { name: TagName }) {
  return <span className={`tag tag-${name}`}>{word[name]}</span>;
}

export const tagWord = word;
