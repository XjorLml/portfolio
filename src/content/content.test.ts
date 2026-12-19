import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { buildResume } from "@/lib/resume";
import { THEME_COLOR } from "@/lib/theme";
import { education, getCurrentRole, getLiveLinks, getProjects, getRoles, profile, skills, stack } from "./index";

/**
 * Content validation: the real content, checked for what its schema cannot
 * say. The schema itself (./schema.ts) runs when these files are loaded, so a
 * field of the wrong shape fails this file before any test starts.
 */

const root = process.cwd();

describe("the profile", () => {
  it("highlights words that are in the headline", () => {
    if (profile.headlineMark) expect(profile.headline).toContain(profile.headlineMark);
  });
});

describe("the roles", () => {
  it("has at least one, newest first", () => {
    const starts = getRoles().map((role) => role.start);
    expect(starts.length).toBeGreaterThan(0);
    expect(starts).toEqual([...starts].sort().reverse());
  });

  it("has at most one with no end date, and it is the current role", () => {
    const open = getRoles().filter((role) => role.end === undefined);
    expect(open.length).toBeLessThanOrEqual(1);
    expect(getCurrentRole()).toEqual(open[0]);
  });

  it("never ends before it starts", () => {
    for (const role of getRoles()) {
      if (role.end) expect(role.end >= role.start, `${role.company}: ${role.start} to ${role.end}`).toBe(true);
    }
  });
});

describe("the projects", () => {
  it("has at least one, and none ends before it starts", () => {
    expect(getProjects().length).toBeGreaterThan(0);
    for (const project of getProjects()) {
      expect(project.end >= project.start, `${project.name}: ${project.start} to ${project.end}`).toBe(true);
    }
  });

  it("links only to https addresses", () => {
    for (const project of getProjects()) {
      for (const link of getLiveLinks(project)) {
        expect(new URL(link.url).protocol, `${project.name}: ${link.label}`).toBe("https:");
      }
    }
  });

  it("does not show a note in place of links when it has links", () => {
    for (const project of getProjects()) {
      if (project.linksNote) expect(getLiveLinks(project), project.name).toEqual([]);
    }
  });
});

describe("education", () => {
  it("names seal files that exist under public/", () => {
    for (const item of education) {
      if (item.seal) expect(existsSync(join(root, "public", item.seal)), item.seal).toBe(true);
    }
  });
});

describe("the stack", () => {
  it("lists the same items on the page as on the résumé", () => {
    const page = stack.flatMap((group) => group.items).sort();
    const resume = skills.flatMap((row) => row.items).sort();
    expect(page).toEqual(resume);
  });
});

describe("the résumé", () => {
  it("carries no phone number and no street address", () => {
    const { basics } = buildResume();
    expect(basics).not.toHaveProperty("phone");
    expect(basics.location).not.toHaveProperty("address");
    expect(basics.location).not.toHaveProperty("postalCode");
    // A Philippine mobile number, written with +63 or a leading 0.
    expect(JSON.stringify(buildResume())).not.toMatch(/(\+63|\b0)[\s-]?9\d{2}[\s-]?\d{3}[\s-]?\d{4}\b/);
  });
});

describe("the code around the content", () => {
  /** Every .ts and .tsx file under a folder. */
  function sources(folder: string): string[] {
    return readdirSync(folder, { withFileTypes: true }).flatMap((entry) => {
      const path = join(folder, entry.name);
      if (entry.isDirectory()) return sources(path);
      return /\.tsx?$/.test(entry.name) ? [path] : [];
    });
  }

  it("reads roles, projects and case studies only through the content index", () => {
    // The index is where isPublished is applied. A page that imported the raw
    // lists would show drafts and private items.
    const src = join(root, "src");
    const raw = /from\s+["'](@\/content|\.\.?(\/\.\.)*\/content|\.)\/(roles|projects|work)["']/;
    const offenders = sources(src)
      .filter((file) => !file.endsWith(".test.ts") && file !== join(src, "content", "index.ts"))
      .filter((file) => raw.test(readFileSync(file, "utf8")))
      .map((file) => file.slice(root.length + 1));
    expect(offenders).toEqual([]);
  });

  it("gives the browser's bars the page's own background colour", () => {
    const css = readFileSync(join(root, "src", "app", "globals.css"), "utf8");
    const paper = css.match(/--paper:\s*light-dark\(\s*(#[0-9a-f]{6})\s*,\s*(#[0-9a-f]{6})\s*\)/i);
    expect(paper?.[1].toLowerCase()).toBe(THEME_COLOR.light);
    expect(paper?.[2].toLowerCase()).toBe(THEME_COLOR.dark);
  });
});
