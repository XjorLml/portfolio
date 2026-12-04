import Link from "next/link";
import { profile } from "@/content";
import { ThemeToggle } from "./theme-toggle";

const nav = [
  { href: "/work", label: "Work" },
  { href: "/experience", label: "Experience" },
  { href: "/resume", label: "Résumé" },
  { href: "/about", label: "About" },
] as const;

export function SiteHeader() {
  return (
    <header className="border-b border-rule print:hidden">
      <div className="mx-auto flex max-w-measure flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-4">
        <Link href="/" className="font-mono text-meta font-medium text-ink no-underline">
          {profile.name}
        </Link>
        <div className="flex items-center gap-5">
          <nav aria-label="Main">
            <ul className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-meta">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-muted no-underline transition-colors duration-150 hover:text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
