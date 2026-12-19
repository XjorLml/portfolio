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
  /** Shorter wording for the Current role card. Falls back to text. */
  short: Text.optional(),
  /** Position in the Current role card. Omit to leave the entry off it. */
  featured: z.number().int().positive().optional(),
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
  /** Shorter bullets for the one-page résumé. When empty, the résumé lists the entries. */
  resume: z.array(Text).default([]),
  status: Status,
  visibility: Visibility,
});
export type Role = z.infer<typeof Role>;

/** The sound-effect words the reactions can letter. Decoration only: never read out, never meaning. */
export const SfxWord = z.enum(["don", "kachi", "zuza", "shu", "pon"]);
export type SfxWord = z.infer<typeof SfxWord>;

export const PathLine = z.object({
  /** What goes wrong. */
  from: Text,
  /** What happens instead. It has to be literally true. */
  to: Text,
  /** The word that lands when the line is played. */
  word: SfxWord.default("pon"),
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
  /** Position in a short list of selected work. Unused while the case studies are archived. */
  homeOrder: z.number().int().positive().optional(),
  status: Status,
  visibility: Visibility,
});
export type CaseStudy = z.infer<typeof CaseStudy>;

export const ProjectLink = z.object({
  /** "Repository", "Live demo", "Download". */
  label: Text,
  /** Leave out until there is one. A link without a URL is never published. */
  url: z.url().optional(),
});
export type ProjectLink = z.infer<typeof ProjectLink>;

export const Project = z.object({
  name: Text,
  kind: z.enum(["personal", "freelance"]),
  start: Month,
  /** Same as start for a one-month project. */
  end: Month,
  stack: z.array(Text).min(1),
  /** One line: what it is. */
  summary: Text,
  /** Two or three sentences: what the app does. */
  description: Text,
  pathLine: PathLine.optional(),
  links: z.array(ProjectLink).default([]),
  /** Shown in place of links when there can be none, e.g. client work. */
  linksNote: Text.optional(),
  /** "How it's built" points. */
  built: z.array(Text).min(1),
  /** One short paragraph for the one-page résumé. */
  resume: Text,
  /** Slug of a case study about this project. */
  caseStudy: z.string().optional(),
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
  /** The school's seal: a file under public/, shown beside the card's text. */
  seal: z.string().startsWith("/").optional(),
});
export type Education = z.infer<typeof Education>;

export const SkillRow = z.object({
  layer: Text,
  items: z.array(Text).min(1),
});

/** One group of the Stack carousel. Each item's icon is found by its name. */
export const StackGroup = z.object({
  group: Text,
  items: z.array(Text).min(1),
});
export type StackGroup = z.infer<typeof StackGroup>;

export const Profile = z.object({
  name: Text,
  title: Text,
  headline: Text,
  /** The closing words of the headline that get the highlight band. */
  headlineMark: Text.optional(),
  /** One line on what I do. The résumé and the page's description use it. The hero shows it only when there is no motto. */
  subline: Text,
  /** One line of mine. The hero shows it under the headline, in the subline's place. */
  motto: Text.optional(),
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
