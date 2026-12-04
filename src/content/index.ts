import { roles } from "./roles";
import { caseStudies } from "./work";
import type { CaseStudy, Entry, Role } from "./schema";

export { profile, skills } from "./profile";
export type { CaseStudy, Entry, PathLine, Profile, Role, Tag } from "./schema";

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
