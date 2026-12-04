import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { Tag } from "@/components/tag";
import { education, getRoles, groupEntries, slugify } from "@/content";
import { formatMonth, formatPeriod } from "@/lib/site";

export const metadata: Metadata = {
  title: "Experience",
  description: "Roles and education, with each piece of work tagged Added, Changed, Fixed or Security.",
};

/** Dates sit above each block, and hang in the left margin on wide screens. */
function Dated({
  period,
  children,
  ...rest
}: { period: string; children: React.ReactNode } & React.ComponentProps<"article">) {
  return (
    <article {...rest} className="xl:-ml-48 xl:grid xl:grid-cols-[10rem_1fr] xl:gap-x-8">
      <p className="font-mono text-meta text-muted xl:pt-1 xl:text-right">{period}</p>
      <div>{children}</div>
    </article>
  );
}

export default function ExperiencePage() {
  const roles = getRoles();

  return (
    <>
      <PageHeader
        title="Experience"
        intro="Newest first. Each entry is tagged the way software changelogs are: Added, Changed, Fixed or Security."
      />

      <div className="mt-section space-y-section">
        {roles.map((role) => (
          <Dated
            key={`${role.company}-${role.start}`}
            id={slugify(role.company)}
            period={formatPeriod(role.start, role.end)}
            aria-labelledby={`${slugify(role.company)}-title`}
          >
            <h2 id={`${slugify(role.company)}-title`} className="mt-1 text-lead font-semibold xl:mt-0">
              {role.title} · {role.company}
            </h2>
            <p className="text-muted">
              {role.about} {role.place}.
            </p>
            <p className="mt-1 font-mono text-meta text-muted">{role.stack.join(", ")}</p>
            <p className="mt-4">{role.summary}</p>

            <div className="mt-6 space-y-6">
              {groupEntries(role.entries).map((group) => (
                <div key={group.tag}>
                  <h3>
                    <Tag name={group.tag} />
                  </h3>
                  <ul className="mt-2 space-y-2 border-l border-rule pl-4">
                    {group.entries.map((entry) => (
                      <li key={entry.text}>{entry.text}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Dated>
        ))}

        <section aria-labelledby="education" className="space-y-6">
          <h2
            id="education"
            className="font-mono text-meta font-medium tracking-wide text-muted uppercase"
          >
            Education
          </h2>
          {education.map((item) => (
            <Dated
              key={item.school}
              period={`${formatMonth(item.start)} – ${formatMonth(item.end)}`}
            >
              <h3 className="mt-1 font-medium xl:mt-0">{item.qualification}</h3>
              <p className="text-muted">
                {item.school}
                {item.honours && <> · {item.honours}</>}
              </p>
            </Dated>
          ))}
        </section>
      </div>
    </>
  );
}
