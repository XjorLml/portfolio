import { Arrow } from "@/components/arrow";
import { PathLine } from "@/components/path-line";
import { ProjectDeck } from "@/components/project-deck";
import { getLiveLinks, getMissingLinks, getProjects, showTodos, slugify, type Project } from "@/content";
import { formatPeriod } from "@/lib/site";

/**
 * One preview per project: what it is, what it does and its links on one
 * side; how it is built and the stack on the other. `place` is where the
 * card is in the deck, "1 / 3".
 */
function ProjectCard({ project, place }: { project: Project; place?: string }) {
  const id = `project-${slugify(project.name)}`;
  const live = getLiveLinks(project);
  // A link without a URL is a reminder. It shows in development and is never published.
  const missing = showTodos ? getMissingLinks(project) : [];
  const hasLinks = live.length + missing.length > 0;

  return (
    <article className="card major project" aria-labelledby={id}>
      <div className="p-main">
        <p className="release-top">
          <span className="kind">{project.kind}</span>
          <span className="dates">{formatPeriod(project.start, project.end)}</span>
          {place && <span className="deck-no">{place}</span>}
        </p>
        <h3 className="project-title" id={id}>
          {project.name}
        </h3>
        <p className="p-sum">{project.summary}</p>
        {project.pathLine && (
          <p className="p-path">
            <PathLine line={project.pathLine} layout="stack" />
          </p>
        )}
        <p className="p-desc">{project.description}</p>

        {(hasLinks || project.linksNote) && (
          <>
            <h4 className="p-label">Links</h4>
            {hasLinks ? (
              <ul className="p-links">
                {live.map((link) => (
                  <li key={link.label}>
                    <rx-link>
                      {/* Another site: a new tab, so this page stays open. The hidden words say so to a screen reader. */}
                      <a className="pill" href={link.url} target="_blank" rel="noopener noreferrer">
                        {link.label}
                        <span className="sr-only"> (opens in a new tab)</span> <Arrow to="up-right" />
                      </a>
                    </rx-link>
                  </li>
                ))}
                {missing.map((link) => (
                  <li key={link.label}>
                    <span className="pill need">
                      {link.label} <b>link needed</b>
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="p-none">{project.linksNote}</p>
            )}
          </>
        )}
      </div>

      <div className="p-side">
        <h4 className="p-label">How it&apos;s built</h4>
        <ul className="p-points">
          {project.built.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        <h4 className="p-label">Stack</h4>
        <ul className="chips">
          {project.stack.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}

/**
 * Projects are the focus of the page, so they come first. Newest first, as a
 * deck: the newest is on top and the others are tucked behind it
 * (components/project-deck.tsx).
 */
export function Projects() {
  const projects = getProjects();
  const dealt = projects.length > 1;

  return (
    <section className="band" id="projects" aria-labelledby="h-projects">
      <h2 className="band-title" id="h-projects">
        Projects
      </h2>
      <p className="band-intro">Things I built on my own time, and one for a client. Newest first.</p>
      <ProjectDeck
        names={projects.map((project) => project.name)}
        cards={projects.map((project, index) => (
          <ProjectCard
            key={project.name}
            project={project}
            place={dealt ? `${index + 1} / ${projects.length}` : undefined}
          />
        ))}
      />
    </section>
  );
}
