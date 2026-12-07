import { CopyAddress } from "@/components/copy-address";
import { profile, skills } from "@/content";

/** The last band of the page: what I work with, and how to reach me. */
export function StackContact() {
  return (
    <div className="duo band">
      <section className="sec" aria-labelledby="h-stack">
        <h2 className="sec-title" id="h-stack">
          Stack
        </h2>
        <dl className="card kv">
          {skills.map((row) => (
            <div key={row.layer}>
              <dt>{row.layer}</dt>
              <dd>{row.items.join(" · ")}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="sec" id="contact" aria-labelledby="h-contact">
        <h2 className="sec-title" id="h-contact">
          Contact
        </h2>
        <div className="card contact-card">
          <p>Email is the fastest way to reach me.</p>
          <p className="contact-mail">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <CopyAddress address={profile.email} />
          </p>
          <p className="acts">
            <rx-link>
              <a className="pill" href={profile.links.linkedin}>
                LinkedIn <span aria-hidden="true">↗</span>
              </a>
            </rx-link>
            <rx-link>
              <a className="pill" href={profile.links.github}>
                GitHub <span aria-hidden="true">↗</span>
              </a>
            </rx-link>
          </p>
        </div>
      </section>
    </div>
  );
}
