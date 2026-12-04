import { projects } from "./projects";
import { roles } from "./roles";
import { caseStudies } from "./work";
import type { CaseStudy, Entry, Project, Role, Tag } from "./schema";

export { education } from "./education";
export { profile, skills } from "./profile";
export type { CaseStudy, Education, Entry, PathLine, Profile, Project, Role, Tag } from "./schema";

/** Keep a Changelog order. */
export const TAG_ORDER: readonly Tag[] = ["added", "changed", "fixed", "security"];

/** A role's entries grouped by tag, in changelog order, skipping empty groups. */
export function groupEntries(entries: Entry[]): { tag: Tag; entries: Entry[] }[] {
  return TAG_ORDER.map((tag) => ({ tag, entries: entries.filter((e) => e.tag === tag) })).filter(
    (group) => group.entries.length > 0,
  );
}

/** "Lifesaver Medicords" → "lifesaver-medicords", for in-page links. */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

type Publishable = { status: "draft" | "published"; visibility?: "public" | "sanitized" | "private" };

/** The one rule for what may reach the built site. */
export function isPublished(item: Publishable): boolean {
  return item.status === "published" && item.visibility !== "private";
}

function publishedEntries(role: Role): Role {
  return { ...role, entries: role.entries.filter(isPublished) };
}

export function getRoles(): Role[] {
  return roles.filter(isPublished).map(publishedEntries);
}

export function getCurrentRole(): Role | undefined {
  return getRoles().find((role) => role.end === undefined);
}

export function getFeaturedEntries(role: Role): Entry[] {
  return role.entries.filter((entry) => entry.featured);
}

export function getCaseStudies(): CaseStudy[] {
  return caseStudies.filter(isPublished);
}

export function getHomeCaseStudies(): CaseStudy[] {
  return getCaseStudies()
    .filter((study) => study.homeOrder !== undefined)
    .sort((a, b) => (a.homeOrder ?? 0) - (b.homeOrder ?? 0));
}

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return getCaseStudies().find((study) => study.slug === slug);
}

export function getProjects(): Project[] {
  return projects
    .filter(isPublished)
    .map((project) => ({ ...project, entries: project.entries.filter(isPublished) }));
}
