import { education, getCurrentRole, profile } from "@/content";
import { PORTRAIT, hasPortrait } from "@/lib/portrait";
import { build, getSiteUrl } from "@/lib/site";

/**
 * The home page described for search engines, as schema.org JSON-LD: a
 * ProfilePage whose subject is one Person. It is built from the same content
 * as the page, so it can only say what the page says.
 *
 * The employer comes from getCurrentRole(), which leaves out a draft or
 * private role. The job title is that role's own title and not the profile's
 * wider one, because here it sits beside the employer's name and has to be
 * the title held there.
 */
export function buildProfilePage() {
  const site = getSiteUrl();
  const role = getCurrentRole();
  const [city, country] = profile.location.split(",").map((part) => part.trim());

  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: `${site}/`,
    name: `${profile.name} · ${profile.title}`,
    inLanguage: "en",
    // The build's own date, fixed when the site is built.
    ...(build.date ? { dateModified: build.date } : {}),
    mainEntity: {
      "@type": "Person",
      "@id": `${site}/#person`,
      name: profile.name,
      jobTitle: role?.title ?? profile.title,
      description: `${profile.headline} ${profile.subline}`,
      url: `${site}/`,
      ...(hasPortrait() ? { image: `${site}${PORTRAIT}` } : {}),
      email: profile.email,
      address: {
        "@type": "PostalAddress",
        addressLocality: city,
        ...(country ? { addressCountry: country } : {}),
      },
      sameAs: [profile.links.github, profile.links.linkedin],
      ...(role ? { worksFor: { "@type": "Organization", name: role.company } } : {}),
      alumniOf: education.map((item) => ({ "@type": "CollegeOrUniversity", name: item.school })),
    },
  };
}

/**
 * JSON for a <script type="application/ld+json">. A "<" is written as its
 * escape so no text in the content can close the script tag.
 */
export function toJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
