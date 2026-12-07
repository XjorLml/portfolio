import type { Metadata } from "next";
import { PrintButton } from "@/components/print-button";
import { education, getProjects, getRoles, profile, skills } from "@/content";
import { formatPeriod, formatYears } from "@/lib/site";

export const metadata: Metadata = {
  title: "Résumé",
  description: `${profile.name}, ${profile.title}. A one-page résumé you can print or save as PDF.`,
};

/** "https://github.com/someone" → "github.com/someone" */
const bare = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "");

/**
 * One plain sheet, rendered from the same data as the rest of the site and
 * sized to print on one A4 page. Roles use their condensed résumé bullets,
 * and projects their one-paragraph version.
 */
export default function ResumePage() {
  return (
    <div className="wrap">
      <div className="resume-bar">
        <p>One page, rendered from the same data as the rest of the site.</p>
        <PrintButton />
      </div>

      <article className="sheet">
        <h1>{profile.name}</h1>
        <p className="r-title">{profile.title}</p>
        <p className="r-contact">
          <span>{profile.location}</span>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <a href={profile.links.github}>{bare(profile.links.github)}</a>
          <a href={profile.links.linkedin}>{bare(profile.links.linkedin)}</a>
        </p>
        <p className="r-summary">{profile.subline}</p>

        <h2>Experience</h2>
        {getRoles().map((role) => {
          const bullets = role.resume.length > 0 ? role.resume : role.entries.map((entry) => entry.text);
          return (
            <div key={`${role.company}-${role.start}`} className="r-item">
              <div className="r-head">
                <h3>
                  {role.title} · {role.company}
                </h3>
                <span>{formatPeriod(role.start, role.end, "present")}</span>
              </div>
              <p className="r-sub">
                {role.place} · {role.stack.join(", ")}
              </p>
              <ul className="bul">
                {bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          );
        })}

        <h2>Projects</h2>
        {getProjects().map((project) => (
          <div key={project.name} className="r-item">
            <div className="r-head">
              <h3>
                {project.name} · {project.kind}
              </h3>
              <span>{formatPeriod(project.start, project.end)}</span>
            </div>
            <p>{project.resume}</p>
          </div>
        ))}

        <h2>Skills</h2>
        <dl className="r-skills">
          {skills.map((row) => (
            <div key={row.layer} className="contents">
              <dt>{row.layer}</dt>
              <dd>{row.items.join(", ")}</dd>
            </div>
          ))}
        </dl>

        <h2>Education</h2>
        {education.map((item) => (
          <div key={item.school} className="r-item">
            <div className="r-head">
              <h3>{item.qualification}</h3>
              <span>{formatYears(item.start, item.end)}</span>
            </div>
            <p className="r-sub">
              {item.school}
              {item.honours && <> · {item.honours}</>}
            </p>
          </div>
        ))}
      </article>
    </div>
  );
}
