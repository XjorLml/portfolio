import type { Metadata } from "next";
import { PrintButton } from "@/components/print-button";
import { education, getProjects, getRoles, profile, skills } from "@/content";
import { formatMonth, formatPeriod } from "@/lib/site";

export const metadata: Metadata = {
  title: "Résumé",
  description: `${profile.name}, ${profile.title}. A one-page résumé you can print or save as PDF.`,
};

/** "https://github.com/XjorLml" → "github.com/XjorLml" */
const bare = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "");

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10 print:mt-5" aria-label={title}>
      <h2 className="border-b border-rule pb-1 font-mono text-meta font-medium tracking-wide text-muted uppercase">
        {title}
      </h2>
      <div className="mt-4 space-y-6 print:mt-2.5 print:space-y-3.5">{children}</div>
    </section>
  );
}

function Heading({ title, period }: { title: React.ReactNode; period: string }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-4">
      <h3 className="font-semibold">{title}</h3>
      <p className="font-mono text-meta text-muted">{period}</p>
    </div>
  );
}

export default function ResumePage() {
  return (
    <article className="pt-section print:pt-0 print:leading-[1.4]">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3 print:hidden">
        <PrintButton />
        <a href="/resume.json" className="font-mono text-meta text-accent underline">
          resume.json
        </a>
      </div>

      <header>
        <h1 className="text-hero font-semibold print:text-[18pt]">{profile.name}</h1>
        <p className="mt-1 text-lead">{profile.title}</p>
        <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-meta text-muted">
          <li>{profile.location}</li>
          <li>
            <a href={`mailto:${profile.email}`} className="text-ink">
              {profile.email}
            </a>
          </li>
          <li>
            <a href={profile.links.github} className="text-ink">
              {bare(profile.links.github)}
            </a>
          </li>
          <li>
            <a href={profile.links.linkedin} className="text-ink">
              {bare(profile.links.linkedin)}
            </a>
          </li>
        </ul>
        <p className="mt-4 max-w-[64ch]">
          {profile.headline} {profile.subline}
        </p>
      </header>

      <Section title="Experience">
        {getRoles().map((role) => (
          <div key={`${role.company}-${role.start}`}>
            <Heading
              title={
                <>
                  {role.title} · {role.company}
                </>
              }
              period={formatPeriod(role.start, role.end)}
            />
            <p className="text-muted">
              {role.about} {role.place}. {role.stack.join(", ")}.
            </p>
            <p className="mt-1">{role.summary}</p>
            <ul className="mt-2 list-disc space-y-0.5 pl-5 marker:text-muted">
              {role.entries.map((entry) => (
                <li key={entry.text}>{entry.text}</li>
              ))}
            </ul>
          </div>
        ))}
      </Section>

      <Section title="Projects">
        {getProjects().map((project) => (
          <div key={project.name} className="break-inside-avoid">
            <Heading
              title={
                <>
                  {project.name} <span className="font-normal text-muted">· {project.kind}</span>
                </>
              }
              period={formatPeriod(project.start, project.end)}
            />
            <p className="text-muted">{project.stack.join(", ")}</p>
            <p className="mt-1">{project.summary}</p>
            <ul className="mt-1 list-disc space-y-0.5 pl-5 marker:text-muted">
              {project.entries.map((entry) => (
                <li key={entry.text}>{entry.text}</li>
              ))}
            </ul>
          </div>
        ))}
      </Section>

      <Section title="Skills">
        <dl className="space-y-1">
          {skills.map((row) => (
            <div key={row.layer} className="grid grid-cols-[6.5rem_1fr] gap-x-3">
              <dt className="font-mono text-meta text-muted">{row.layer}</dt>
              <dd>{row.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section title="Education">
        {education.map((item) => (
          <div key={item.school} className="break-inside-avoid">
            <Heading
              title={item.qualification}
              period={`${formatMonth(item.start)} – ${formatMonth(item.end)}`}
            />
            <p className="text-muted">
              {item.school}
              {item.honours && <> · {item.honours}</>}
            </p>
          </div>
        ))}
      </Section>
    </article>
  );
}
