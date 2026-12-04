import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { PathLine } from "@/components/path-line";
import { Tag } from "@/components/tag";
import { getCaseStudies, getProjects, slugify } from "@/content";
import { formatPeriod } from "@/lib/site";

export const metadata: Metadata = {
  title: "Work",
  description: "Case studies from my roles and freelance work, and the side projects I have shipped.",
};

function SectionLabel({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="mb-block font-mono text-meta font-medium tracking-wide text-muted uppercase">
      {children}
    </h2>
  );
}

export default function WorkPage() {
  const studies = getCaseStudies();
  const projects = getProjects();

  return (
    <>
      <PageHeader
        title="Work"
        intro="Short case studies first, then side projects. Employer work is described in general terms."
      />

      <section aria-labelledby="case-studies" className="mt-section">
        <SectionLabel id="case-studies">Case studies</SectionLabel>
        <ul className="divide-y divide-rule border-y border-rule">
          {studies.map((study) => (
            <li key={study.slug}>
              <Link href={`/work/${study.slug}`} className="group block py-4 no-underline">
                <span className="flex items-baseline justify-between gap-4">
                  <span className="font-medium text-ink group-hover:underline">{study.title}</span>
                  <span
                    aria-hidden="true"
                    className="text-muted transition-colors duration-150 group-hover:text-accent"
                  >
                    →
                  </span>
                </span>
                <PathLine line={study.pathLine} />
                <span className="mt-1 block text-muted">{study.summary}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="projects" className="mt-section">
        <SectionLabel id="projects">Side projects</SectionLabel>
        <div className="space-y-12">
          {projects.map((project) => (
            <article key={project.name} aria-labelledby={`${slugify(project.name)}-name`}>
              <p className="font-mono text-meta text-muted">
                {formatPeriod(project.start, project.end)} · {project.kind}
              </p>
              <h3 id={`${slugify(project.name)}-name`} className="mt-1 text-lead font-semibold">
                {project.name}
              </h3>
              <p className="mt-1 font-mono text-meta text-muted">{project.stack.join(", ")}</p>
              <p className="mt-3">{project.summary}</p>
              <ul className="mt-4 space-y-2">
                {project.entries.map((entry) => (
                  <li key={entry.text} className="grid grid-cols-[9ch_1fr] gap-x-3">
                    <Tag name={entry.tag} />
                    <span>{entry.text}</span>
                  </li>
                ))}
              </ul>
              {project.caseStudy && (
                <p className="mt-4">
                  <Link href={`/work/${project.caseStudy}`} className="text-accent underline">
                    Read the case study
                  </Link>
                  <span aria-hidden="true" className="text-accent">
                    {" "}
                    →
                  </span>
                </p>
              )}
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
