import Image from "next/image";
import { FilteredLog } from "@/components/filtered-log";
import { NoBreak } from "@/components/no-break";
import { Tag } from "@/components/tag";
import { education, getRoles, groupEntries, slugify, TAG_ORDER } from "@/content";
import { formatMonth, formatPeriod } from "@/lib/site";

/** Both roles with their tagged entries, then education. Dates hang in a left margin on wide screens. */
export function Experience() {
  const roles = getRoles();
  const entries = roles.flatMap((role) => role.entries);
  const counts = {
    all: entries.length,
    ...Object.fromEntries(TAG_ORDER.map((tag) => [tag, entries.filter((entry) => entry.tag === tag).length])),
  } as React.ComponentProps<typeof FilteredLog>["counts"];

  return (
    <section className="band" id="experience" aria-labelledby="h-experience">
      <h2 className="band-title" id="h-experience">
        Experience
      </h2>
      <p className="band-intro">
        Newest first. Each entry is tagged the way software changelogs are: Added, Changed, Fixed or
        Security.
      </p>

      <FilteredLog counts={counts}>
        {roles.map((role) => {
          const id = `role-${slugify(role.company)}`;
          return (
            <article key={id} className="rel" aria-labelledby={id}>
              <p className="rel-key">
                {!role.end && <span className="stamp sm">Now</span>}
                <span className="dates">{formatPeriod(role.start, role.end, "present")}</span>
              </p>
              <div className="card release">
                <h3 className="release-title" id={id}>
                  <NoBreak>{`${role.title} · ${role.company}`}</NoBreak>
                </h3>
                <p className="org">
                  {role.about} {role.place}.
                </p>
                <ul className="chips">
                  {role.stack.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p className="scope">{role.summary}</p>
                <div className="tag-groups">
                  {groupEntries(role.entries).map((group) => (
                    <section key={group.tag} className="tag-group" data-tag={group.tag}>
                      <h4>
                        <Tag name={group.tag} />
                      </h4>
                      <ul>
                        {group.entries.map((entry) => (
                          <li key={entry.text}>{entry.text}</li>
                        ))}
                      </ul>
                    </section>
                  ))}
                </div>
              </div>
            </article>
          );
        })}

        <section className="group" aria-labelledby="h-education">
          <h3 className="sec-title" id="h-education">
            Education
          </h3>
          {education.map((item) => (
            <article key={item.school} className="rel">
              <p className="rel-key">
                <span className="dates">
                  {formatMonth(item.start)} – {formatMonth(item.end)}
                </span>
              </p>
              <div className={`card pre release${item.seal ? " school" : ""}`}>
                {/* The school's name is beside it, so the seal is decoration. */}
                {item.seal && (
                  <span className="school-seal">
                    <Image src={item.seal} alt="" width={44} height={44} />
                  </span>
                )}
                <div>
                  <h4 className="release-title">{item.qualification}</h4>
                  <p className="org">
                    {item.school}
                    {item.honours && <> · {item.honours}</>}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </section>
      </FilteredLog>
    </section>
  );
}
