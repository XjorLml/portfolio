import { about, hasAbout } from "@/content";

/**
 * A few sentences in my own voice. Until they are written, development shows
 * a dashed TODO box and the published site leaves the section out.
 */
export function About() {
  if (!hasAbout) return null;

  return (
    <section className="band" id="about" aria-labelledby="h-about">
      <h2 className="band-title" id="h-about">
        About
      </h2>
      <div className="prose">
        {about.length > 0 ? (
          about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)
        ) : (
          <div className="todo">
            <b>TODO(content)</b>
            This section has no text yet: a few sentences in my own voice, in{" "}
            <code>src/content/about.ts</code>. A dashed box like this one marks anything still missing.
            It never reaches the published site.
          </div>
        )}
      </div>
    </section>
  );
}
