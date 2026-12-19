import { describe, expect, it, vi } from "vitest";

/**
 * The one rule for what is public: an item reaches the site only when it is
 * published and not private (isPublished in ./index.ts).
 *
 * This file swaps the real roles, projects and case studies for made-up ones.
 * Each hidden item carries a word starting with HIDDEN, and the tests look for
 * those words in everything the site is built from: the lists the pages draw,
 * /resume.json and the structured data. None may appear.
 */
const fixtures = vi.hoisted(() => {
  const role = {
    place: "Somewhere",
    about: "A company.",
    stack: ["TypeScript"],
    resume: [],
  };
  const project = {
    kind: "personal",
    start: "2026-01",
    end: "2026-02",
    stack: ["TypeScript"],
    links: [],
  };
  const study = {
    pathLine: { from: "a", to: "b", word: "pon" },
    where: "Somewhere",
    start: "2026-01",
    stack: ["TypeScript"],
    notes: [],
  };

  return {
    roles: [
      {
        ...role,
        // The newest role, with no end date, is a draft: it must not become the employer.
        title: "HIDDEN-DRAFT-TITLE",
        company: "HIDDEN-DRAFT-EMPLOYER",
        start: "2026-06",
        summary: "HIDDEN-DRAFT-SUMMARY",
        entries: [{ tag: "added", text: "HIDDEN-DRAFT-ROLE-ENTRY", status: "published" }],
        status: "draft",
        visibility: "public",
      },
      {
        ...role,
        // Published, but private. Also with no end date.
        title: "HIDDEN-PRIVATE-TITLE",
        company: "HIDDEN-PRIVATE-EMPLOYER",
        start: "2026-03",
        summary: "HIDDEN-PRIVATE-SUMMARY",
        entries: [{ tag: "added", text: "HIDDEN-PRIVATE-ROLE-ENTRY", status: "published" }],
        status: "published",
        visibility: "private",
      },
      {
        ...role,
        title: "Shown Title",
        company: "Shown Employer",
        start: "2025-01",
        end: "2026-02",
        summary: "Shown summary.",
        entries: [
          { tag: "added", text: "Shown entry.", status: "published" },
          { tag: "fixed", text: "HIDDEN-DRAFT-ENTRY", status: "draft" },
        ],
        status: "published",
        visibility: "sanitized",
      },
    ],
    projects: [
      {
        ...project,
        name: "Shown Project",
        summary: "Shown project summary.",
        description: "Shown project description.",
        built: ["Shown project detail."],
        resume: "Shown project paragraph.",
        links: [{ label: "Repository", url: "https://example.com/shown" }],
        status: "published",
        visibility: "public",
      },
      {
        ...project,
        name: "HIDDEN-DRAFT-PROJECT",
        summary: "HIDDEN-DRAFT-PROJECT-SUMMARY",
        description: "HIDDEN-DRAFT-PROJECT-DESCRIPTION",
        built: ["HIDDEN-DRAFT-PROJECT-DETAIL"],
        resume: "HIDDEN-DRAFT-PROJECT-PARAGRAPH",
        links: [{ label: "Repository", url: "https://example.com/HIDDEN-DRAFT-LINK" }],
        status: "draft",
        visibility: "public",
      },
      {
        ...project,
        name: "HIDDEN-PRIVATE-PROJECT",
        summary: "HIDDEN-PRIVATE-PROJECT-SUMMARY",
        description: "HIDDEN-PRIVATE-PROJECT-DESCRIPTION",
        built: ["HIDDEN-PRIVATE-PROJECT-DETAIL"],
        resume: "HIDDEN-PRIVATE-PROJECT-PARAGRAPH",
        links: [{ label: "Repository", url: "https://example.com/HIDDEN-PRIVATE-LINK" }],
        status: "published",
        visibility: "private",
      },
    ],
    caseStudies: [
      { ...study, slug: "shown-study", title: "Shown Study", summary: "Shown.", status: "published", visibility: "public" },
      { ...study, slug: "hidden-draft-study", title: "HIDDEN-DRAFT-STUDY", summary: "HIDDEN", status: "draft", visibility: "public" },
      { ...study, slug: "hidden-private-study", title: "HIDDEN-PRIVATE-STUDY", summary: "HIDDEN", status: "published", visibility: "private" },
    ],
  };
});

vi.mock("./roles", () => ({ roles: fixtures.roles }));
vi.mock("./projects", () => ({ projects: fixtures.projects }));
vi.mock("./work", () => ({ caseStudies: fixtures.caseStudies }));

const { getCaseStudies, getCaseStudy, getCurrentRole, getProjects, getRoles, isPublished, profile } = await import(
  "./index"
);
const { buildResume } = await import("@/lib/resume");
const { buildProfilePage } = await import("@/lib/structured-data");

describe("isPublished", () => {
  it("lets through what is published and not private", () => {
    expect(isPublished({ status: "published", visibility: "public" })).toBe(true);
    expect(isPublished({ status: "published", visibility: "sanitized" })).toBe(true);
    expect(isPublished({ status: "published" })).toBe(true);
  });

  it("stops a draft, whatever its visibility", () => {
    expect(isPublished({ status: "draft", visibility: "public" })).toBe(false);
    expect(isPublished({ status: "draft", visibility: "sanitized" })).toBe(false);
    expect(isPublished({ status: "draft" })).toBe(false);
  });

  it("stops a private item, even when it is published", () => {
    expect(isPublished({ status: "published", visibility: "private" })).toBe(false);
  });
});

describe("a draft or private item", () => {
  it("is in none of the lists the pages draw", () => {
    expect(getRoles().map((role) => role.company)).toEqual(["Shown Employer"]);
    expect(getRoles()[0].entries.map((entry) => entry.text)).toEqual(["Shown entry."]);
    expect(getProjects().map((project) => project.name)).toEqual(["Shown Project"]);
    expect(getCaseStudies().map((study) => study.slug)).toEqual(["shown-study"]);
    expect(getCaseStudy("hidden-draft-study")).toBeUndefined();
    expect(getCaseStudy("hidden-private-study")).toBeUndefined();

    expect(JSON.stringify([getRoles(), getProjects(), getCaseStudies()])).not.toContain("HIDDEN");
  });

  it("is never the current role", () => {
    expect(getCurrentRole()).toBeUndefined();
  });

  it("is not in /resume.json", () => {
    const resume = JSON.stringify(buildResume());
    expect(resume).toContain("Shown Employer");
    expect(resume).toContain("Shown Project");
    expect(resume).not.toContain("HIDDEN");
  });

  it("is not in the structured data", () => {
    const page = buildProfilePage();
    expect(JSON.stringify(page)).not.toContain("HIDDEN");
    // With no public current role there is no employer, and the title is the profile's own.
    expect(page.mainEntity).not.toHaveProperty("worksFor");
    expect(page.mainEntity.jobTitle).toBe(profile.title);
  });
});
