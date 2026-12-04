import { z } from "zod";

/** Draft items never reach a page, /resume.json or /llms.txt. */
export const Status = z.enum(["draft", "published"]);

/** Private items never reach the built site. Sanitized items are published with details generalised. */
export const Visibility = z.enum(["public", "sanitized", "private"]);

/** The four Keep a Changelog headings used on the site. */
export const Tag = z.enum(["added", "changed", "fixed", "security"]);
export type Tag = z.infer<typeof Tag>;

/** A month, written YYYY-MM. */
const Month = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, "Use YYYY-MM");

const Text = z.string().trim().min(1);

export const Entry = z.object({
  tag: Tag,
  text: Text,
  /** Shorter wording for the home page. Falls back to text. */
  short: Text.optional(),
  /** Shown in the home page's Current role block. */
  featured: z.boolean().default(false),
  status: Status.default("published"),
});
export type Entry = z.infer<typeof Entry>;

export const Role = z.object({
  title: Text,
  company: Text,
  place: Text,
  /** One line on what the company or product is. */
  about: Text,
  start: Month,
  /** Omit for a current role. */
  end: Month.optional(),
  stack: z.array(Text).min(1),
  summary: Text,
  entries: z.array(Entry).min(1),
  status: Status,
  visibility: Visibility,
});
export type Role = z.infer<typeof Role>;

export const PathLine = z.object({
  /** What goes wrong. */
  from: Text,
  /** What happens instead. */
  to: Text,
});
export type PathLine = z.infer<typeof PathLine>;

export const CaseStudy = z.object({
  slug: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Use kebab-case"),
  title: Text,
  pathLine: PathLine,
  summary: Text,
  /** Facts row. */
  where: Text,
  start: Month,
  end: Month.optional(),
  stack: z.array(Text).min(1),
  /** Credit or confidentiality notes, e.g. "Co-developed." */
  notes: z.array(Text).default([]),
  /** Position in the home page's Selected work. Omit to leave it off the home page. */
  homeOrder: z.number().int().positive().optional(),
  status: Status,
  visibility: Visibility,
});
export type CaseStudy = z.infer<typeof CaseStudy>;

export const Project = z.object({
  name: Text,
  kind: z.enum(["personal", "freelance"]),
  start: Month,
  /** Same as start for a one-month project. */
  end: Month,
  stack: z.array(Text).min(1),
  summary: Text,
  /** Slug of a case study about this project. */
  caseStudy: z.string().optional(),
  entries: z.array(Entry).min(1),
  status: Status,
  visibility: Visibility,
});
export type Project = z.infer<typeof Project>;

export const Education = z.object({
  qualification: Text,
  school: Text,
  start: Month,
  end: Month,
  honours: Text.optional(),
});
export type Education = z.infer<typeof Education>;

export const SkillRow = z.object({
  layer: Text,
  items: z.array(Text).min(1),
});

export const Profile = z.object({
  name: Text,
  title: Text,
  headline: Text,
  subline: Text,
  location: Text,
  locationShort: Text,
  timezone: Text,
  email: z.email(),
  links: z.object({
    github: z.url(),
    linkedin: z.url(),
  }),
});
export type Profile = z.infer<typeof Profile>;
