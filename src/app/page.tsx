import type { Metadata } from "next";
import { About } from "@/components/home/about";
import { Contact } from "@/components/home/contact";
import { Experience } from "@/components/home/experience";
import { Hero } from "@/components/home/hero";
import { Projects } from "@/components/home/projects";
import { Stack } from "@/components/home/stack";
import { openGraph } from "@/lib/share";
import { buildProfilePage, toJsonLd } from "@/lib/structured-data";

/** This page is the one address for the site. Set here and not in the layout, so /resume and the 404 page do not claim it. */
export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { ...openGraph, url: "/" },
};

/**
 * The whole site on one page. The nav jumps to its sections, and projects
 * come before experience because projects are the focus. The résumé is a
 * PDF download; /resume is only the sheet it is printed from.
 */
export default function Home() {
  return (
    <div className="wrap">
      {/* Who the page is about, for search engines (lib/structured-data.ts). */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(buildProfilePage()) }} />
      <Hero />
      <Projects />
      <Experience />
      <About />
      <Stack />
      <Contact />
    </div>
  );
}
