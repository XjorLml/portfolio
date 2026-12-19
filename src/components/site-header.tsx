import { hasAbout, profile } from "@/content";
import { HeaderBar, type Section } from "./header-bar";

/** The sections of the one page that the nav jumps to, in page order. */
export const sections: Section[] = [
  // The top of the page. No element has this id: "#top" is the browser's own name for it.
  { id: "top", label: "Home", home: true },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  ...(hasAbout ? [{ id: "about", label: "About" }] : []),
  { id: "contact", label: "Contact" },
];

/** Stays in view while the page scrolls. On a phone only the row of links stays. */
export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="wrap">
        <HeaderBar name={profile.name} sections={sections} />
      </div>
    </header>
  );
}
