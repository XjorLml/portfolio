import { afterEach, describe, expect, it, vi } from "vitest";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { getCurrentRole, profile } from "@/content";
import { buildProfilePage, toJsonLd } from "./structured-data";

afterEach(() => vi.unstubAllEnvs());

describe("the structured data", () => {
  it("describes one person on a profile page, at the site's address", () => {
    vi.stubEnv("SITE_URL", "https://example.com");
    const page = buildProfilePage();
    expect(page["@type"]).toBe("ProfilePage");
    expect(page.url).toBe("https://example.com/");
    expect(page.mainEntity["@type"]).toBe("Person");
    expect(page.mainEntity.name).toBe(profile.name);
    expect(page.mainEntity.sameAs).toEqual([profile.links.github, profile.links.linkedin]);
  });

  it("gives the title held at the current employer, word for word", () => {
    const role = getCurrentRole();
    const person = buildProfilePage().mainEntity;
    if (role) {
      expect(person.jobTitle).toBe(role.title);
      expect(person).toHaveProperty("worksFor.name", role.company);
    } else {
      expect(person.jobTitle).toBe(profile.title);
    }
  });

  it("cannot close its own script tag", () => {
    const text = toJsonLd({ note: "</script><script>alert(1)</script>" });
    expect(text).not.toContain("<");
    expect(JSON.parse(text)).toEqual({ note: "</script><script>alert(1)</script>" });
  });
});

describe("the sitemap", () => {
  it("lists the one page, at the site's address", () => {
    vi.stubEnv("SITE_URL", "https://example.com");
    expect(sitemap().map((entry) => entry.url)).toEqual(["https://example.com/"]);
  });
});

describe("robots", () => {
  it("opens the published site and names the sitemap", () => {
    vi.stubEnv("SITE_URL", "https://example.com");
    vi.stubEnv("VERCEL_ENV", "production");
    expect(robots()).toEqual({
      rules: { userAgent: "*", allow: "/" },
      sitemap: "https://example.com/sitemap.xml",
    });
  });

  it("keeps crawlers out of a Vercel preview", () => {
    vi.stubEnv("VERCEL_ENV", "preview");
    expect(robots()).toEqual({ rules: { userAgent: "*", disallow: "/" } });
  });
});
