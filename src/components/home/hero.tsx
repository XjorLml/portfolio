import { Arrow } from "@/components/arrow";
import { NoBreak } from "@/components/no-break";
import { Tag } from "@/components/tag";
import { getCurrentRole, getFeaturedEntries, profile } from "@/content";
import { formatPeriod } from "@/lib/site";

/** "A healthcare platform." → "a healthcare platform", to sit after the company name. */
const inline = (sentence: string) => sentence.charAt(0).toLowerCase() + sentence.slice(1).replace(/\.$/, "");

/** The headline, with a flat highlight band behind its closing words. */
function Headline() {
  const { headline, headlineMark } = profile;
  const at = headlineMark ? headline.lastIndexOf(headlineMark) : -1;
  if (!headlineMark || at < 0) return <h1>{headline}</h1>;
  return (
    <h1>
      {headline.slice(0, at)}
      <mark>{headlineMark}</mark>
      {headline.slice(at + headlineMark.length)}
    </h1>
  );
}

/** The top of the page: who I am and how to reach me, beside the current role. */
export function Hero() {
  const role = getCurrentRole();

  return (
    <div className="hero">
      <div>
        <Headline />
        <p className="lede">{profile.subline}</p>
        <p className="where">
          {profile.locationShort} · {profile.timezone}
        </p>
        <p className="actions">
          {/* The one big reaction on the site. */}
          <rx-link variant="primary">
            <a className="sk-btn primary" href={`mailto:${profile.email}`}>
              Email me
            </a>
          </rx-link>
          {/* The résumé is a file: public/resume.pdf, printed from /resume by pnpm resume:pdf. */}
          <rx-link>
            <a className="sk-btn" href="/resume.pdf" download={`${profile.name.replace(/\s+/g, "-")}-Resume.pdf`}>
              <svg className="dl-icon" viewBox="0 0 20 20" aria-hidden="true">
                <path d="M10 3v9.5M6 8.75l4 4 4-4M4 16.5h12" />
              </svg>
              <span className="sr-only">Download </span>Résumé
            </a>
          </rx-link>
        </p>
      </div>

      {role && (
        <section aria-labelledby="h-role">
          <h2 className="sec-title" id="h-role">
            Current role
          </h2>
          <article className="card major release">
            <p className="release-top">
              <span className="stamp">Now</span>
              <span className="dates">{formatPeriod(role.start, role.end)}</span>
            </p>
            <h3 className="release-title">
              <NoBreak>{role.title}</NoBreak>
            </h3>
            <p className="org">
              {role.company} · {inline(role.about)}
            </p>
            <ul className="chips">
              {role.stack.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <ul className="entries">
              {getFeaturedEntries(role).map((entry) => (
                <li key={entry.text}>
                  <Tag name={entry.tag} />
                  <span>{entry.short ?? entry.text}</span>
                </li>
              ))}
            </ul>
            <p className="acts">
              <rx-link>
                <a className="pill" href="#experience">
                  Full experience <Arrow to="down" />
                </a>
              </rx-link>
            </p>
          </article>
        </section>
      )}
    </div>
  );
}
