import { About } from "@/components/home/about";
import { Contact } from "@/components/home/contact";
import { Experience } from "@/components/home/experience";
import { Hero } from "@/components/home/hero";
import { Projects } from "@/components/home/projects";
import { Stack } from "@/components/home/stack";

/**
 * The whole site on one page. The nav jumps to its sections, and projects
 * come before experience because projects are the focus. The résumé is a
 * PDF download; /resume is only the sheet it is printed from.
 */
export default function Home() {
  return (
    <div className="wrap">
      <Hero />
      <Projects />
      <Experience />
      <About />
      <Stack />
      <Contact />
    </div>
  );
}
