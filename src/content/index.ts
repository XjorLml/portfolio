import { projects } from "./projects";
import { roles } from "./roles";
import { caseStudies } from "./work";
import type { CaseStudy, Entry, Project, ProjectLink, Role, Tag } from "./schema";

import { about } from "./about";

export { about };
export { education } from "./education";
export { profile, skills, stack } from "./profile";
export { stackIcons, stackMarks } from "./stack-icons";
export type {
  CaseStudy,
  Education,
  Entry,
  PathLine,
  Profile,
  Project,
  ProjectLink,
  Role,
  SfxWord,
  StackGroup,
  Tag,
} from "./schema";

/**
 * Reminders for content that is still missing (a dashed TODO box, a "link
 * needed" pill) show in development only. They never reach the published site.
 */
export const showTodos = process.env.NODE_ENV !== "production";

/** Whether the page has an About section: once there is text for it, or as a reminder in development. */
export const hasAbout = about.length > 0 || showTodos;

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

/**
 * The entries the hero's Current role card showed, in the order their
 * `featured` numbers give. Nothing uses this since the portrait took the
 * card's place (docs/brief.md, section 22); it is kept in case the card returns.
 */
export function getFeaturedEntries(role: Role): Entry[] {
  return role.entries
    .filter((entry) => entry.featured !== undefined)
    .sort((a, b) => (a.featured ?? 0) - (b.featured ?? 0));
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
  return projects.filter(isPublished);
}

/** A project's links that have a URL. The rest are reminders (see showTodos). */
export function getLiveLinks(project: Project): (ProjectLink & { url: string })[] {
  return project.links.filter((link): link is ProjectLink & { url: string } => Boolean(link.url));
}

/** A project's links that still need a URL. */
export function getMissingLinks(project: Project): ProjectLink[] {
  return project.links.filter((link) => !link.url);
}
