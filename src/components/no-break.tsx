import { Fragment } from "react";

/** Keeps each hyphenated word, such as "Full-Stack", on one line. */
export function NoBreak({ children }: { children: string }) {
  return children.split(/(\S+-\S+)/).map((part, i) =>
    i % 2 === 1 ? (
      <span key={i} className="nb">
        {part}
      </span>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}
