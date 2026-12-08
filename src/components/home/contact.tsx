import { Arrow } from "@/components/arrow";
import { CopyAddress } from "@/components/copy-address";
import { profile } from "@/content";

/** The last section of the page: how to reach me. */
export function Contact() {
  return (
    <section className="band contact" id="contact" aria-labelledby="h-contact">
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
              LinkedIn <Arrow to="up-right" />
            </a>
          </rx-link>
          <rx-link>
            <a className="pill" href={profile.links.github}>
              GitHub <Arrow to="up-right" />
            </a>
          </rx-link>
        </p>
      </div>
    </section>
  );
}
