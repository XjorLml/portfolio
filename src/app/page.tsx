import Link from "next/link";
import { PathLine } from "@/components/path-line";
import { Tag } from "@/components/tag";
import {
  getCurrentRole,
  getFeaturedEntries,
  getHomeCaseStudies,
  profile,
  skills,
} from "@/content";
import { formatPeriod } from "@/lib/site";

function SectionLabel({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="mb-block font-mono text-meta font-medium tracking-wide text-muted uppercase">
      {children}
    </h2>
  );
}

export default function Home() {
  const role = getCurrentRole();
  const work = getHomeCaseStudies();

  return (
    <>
      <section aria-labelledby="intro" className="pt-section">
        <h1 id="intro" className="max-w-[24ch] text-hero font-semibold text-balance">
          {profile.headline}
        </h1>
        <p className="mt-5 max-w-[52ch] text-lead text-muted">{profile.subline}</p>
        <p className="mt-6 font-mono text-meta text-muted">
          {profile.locationShort} · {profile.timezone}
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="rounded-md bg-accent px-4 py-2.5 font-medium text-on-accent no-underline transition-opacity duration-150 hover:opacity-90"
          >
            Email me
          </a>
          <Link
            href="/resume"
            className="rounded-md border border-rule px-4 py-2.5 font-medium text-ink no-underline transition-colors duration-150 hover:border-muted"
          >
            Résumé
          </Link>
        </div>
      </section>

      {role && (
        <section aria-labelledby="current-role" className="mt-section">
          <SectionLabel id="current-role">Current role</SectionLabel>
          <p className="font-mono text-meta text-muted">
            {formatPeriod(role.start, role.end)}
          </p>
          <p className="mt-1 font-medium">
            {role.title} · {role.company}
          </p>
          <p className="text-muted">{role.stack.join(", ")}</p>
          <ul className="mt-4 space-y-2">
            {getFeaturedEntries(role).map((entry) => (
              <li key={entry.text} className="grid grid-cols-[9ch_1fr] gap-x-3">
                <Tag name={entry.tag} />
                <span>{entry.short ?? entry.text}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5">
            <Link href="/experience" className="text-accent underline">
              Full experience
            </Link>
            <span aria-hidden="true" className="text-accent">
              {" "}
              →
            </span>
          </p>
        </section>
      )}

      <section aria-labelledby="selected-work" className="mt-section">
        <SectionLabel id="selected-work">Selected work</SectionLabel>
        <ul className="divide-y divide-rule border-y border-rule">
          {work.map((study) => (
            <li key={study.slug}>
              <Link
                href={`/work/${study.slug}`}
                className="group flex items-baseline justify-between gap-4 py-4 no-underline"
              >
                <span>
                  <span className="font-medium text-ink group-hover:underline">{study.title}</span>
                  <PathLine line={study.pathLine} />
                </span>
                <span
                  aria-hidden="true"
                  className="text-muted transition-colors duration-150 group-hover:text-accent"
                >
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-5">
          <Link href="/work" className="text-accent underline">
            All work and projects
          </Link>
          <span aria-hidden="true" className="text-accent">
            {" "}
            →
          </span>
        </p>
      </section>

      <section aria-labelledby="stack" className="mt-section">
        <SectionLabel id="stack">Stack</SectionLabel>
        <dl className="space-y-3">
          {skills.map((row) => (
            <div key={row.layer} className="grid gap-x-3 sm:grid-cols-[9ch_1fr]">
              <dt className="font-mono text-meta text-muted sm:pt-0.5">{row.layer}</dt>
              <dd>{row.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="contact" className="mt-section">
        <SectionLabel id="contact">Contact</SectionLabel>
        <ul className="space-y-1">
          <li>
            <a href={`mailto:${profile.email}`} className="text-accent underline">
              {profile.email}
            </a>
          </li>
          <li>
            <a href={profile.links.linkedin} className="text-accent underline">
              LinkedIn
            </a>
          </li>
          <li>
            <a href={profile.links.github} className="text-accent underline">
              GitHub
            </a>
          </li>
        </ul>
      </section>
    </>
  );
}
