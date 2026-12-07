import { About } from "@/components/home/about";
import { Experience } from "@/components/home/experience";
import { Hero } from "@/components/home/hero";
import { Projects } from "@/components/home/projects";
import { StackContact } from "@/components/home/stack-contact";

/**
 * The whole site on one page. The nav jumps to its sections, and projects
 * come before experience because projects are the focus. Only the résumé
 * is a page of its own.
 */
export default function Home() {
  return (
    <div className="wrap">
      <Hero />
      <Projects />
      <Experience />
      <About />
      <StackContact />
    </div>
  );
}
