import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { THEME_COLOR, THEME_KEY } from "../src/lib/theme";

/**
 * The smoke test: every address the built site answers is opened in a real
 * browser. A page fails if the browser reports an error, if it scrolls
 * sideways, or if the axe accessibility scan finds a WCAG A or AA problem in
 * either theme. Run it after a build: `pnpm build && pnpm test:e2e`.
 */

/** Every address that answers with a page. */
const PAGES = [
  { name: "the home page", path: "/", status: 200 },
  { name: "the résumé sheet", path: "/resume", status: 200 },
  { name: "the 404 page", path: "/no-such-page", status: 404 },
  // The effects workbench is for development. The published site must not have it.
  { name: "the effects workbench, which is not published", path: "/vfx", status: 404 },
];

/** Every address that answers with a file. */
const FILES = [
  { path: "/robots.txt", type: "text/plain" },
  { path: "/sitemap.xml", type: "application/xml" },
  { path: "/resume.json", type: "application/json" },
  { path: "/resume.pdf", type: "application/pdf" },
  { path: "/opengraph-image", type: "image/png" },
  { path: "/icon.svg", type: "image/svg+xml" },
  { path: "/stack-icons.svg", type: "image/svg+xml" },
];

/** The old addresses, and the ones a reader might guess (next.config.ts). */
const REDIRECTS = [
  { from: "/projects", to: "/#projects" },
  { from: "/experience", to: "/#experience" },
  { from: "/contact", to: "/#contact" },
  { from: "/work", to: "/#projects" },
  { from: "/work/anything", to: "/#projects" },
];

const WCAG = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

/**
 * Collects what the browser reports as an error while the page is open:
 * console errors and uncaught script errors. A page that is meant to answer
 * 404 logs that one line about itself, which is not a fault.
 */
function watchErrors(page: Page, path: string, status: number): string[] {
  const errors: string[] = [];
  page.on("console", (message) => {
    if (message.type() !== "error") return;
    const from = message.location().url;
    const own404 = status === 404 && /status of 404/.test(message.text()) && new URL(from).pathname === path;
    if (!own404) errors.push(`console: ${message.text()} (${from})`);
  });
  page.on("pageerror", (error) => errors.push(`script: ${error.message}`));
  return errors;
}

/** Opens the page already in the dark theme, as a reload after the reader's switch would. */
async function startDark(page: Page) {
  await page.addInitScript((key) => sessionStorage.setItem(key, "dark"), THEME_KEY);
}

for (const { name, path, status } of PAGES) {
  test.describe(name, () => {
    test("opens with no errors and does not scroll sideways", async ({ page }) => {
      const errors = watchErrors(page, path, status);
      const response = await page.goto(path);
      expect(response?.status()).toBe(status);
      await page.waitForLoadState("networkidle");

      const { content, window } = await page.evaluate(() => ({
        content: document.documentElement.scrollWidth,
        window: document.documentElement.clientWidth,
      }));
      expect(content, "the page is wider than the window").toBeLessThanOrEqual(window);
      expect(errors).toEqual([]);
    });

    for (const theme of ["light", "dark"] as const) {
      test(`passes the accessibility scan in the ${theme} theme`, async ({ page }) => {
        if (theme === "dark") await startDark(page);
        await page.goto(path);
        await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
        await page.waitForLoadState("networkidle");

        const { violations } = await new AxeBuilder({ page }).withTags(WCAG).analyze();
        // One line per problem, so a failure says what and where.
        const found = violations.flatMap((violation) =>
          violation.nodes.map((node) => `${violation.id}: ${violation.help} at ${node.target.join(" ")}`),
        );
        expect(found).toEqual([]);
      });
    }
  });
}

test.describe("the files", () => {
  for (const { path, type } of FILES) {
    test(`${path} is served as ${type}`, async ({ request }) => {
      const response = await request.get(path);
      expect(response.status()).toBe(200);
      expect(response.headers()["content-type"]).toContain(type);
      expect((await response.body()).length).toBeGreaterThan(0);
    });
  }

  test("robots.txt opens the site and names the sitemap, which lists one page", async ({ request }) => {
    const robots = await (await request.get("/robots.txt")).text();
    expect(robots).toMatch(/^Allow: \/$/m);
    expect(robots).toMatch(/^Sitemap: \S+\/sitemap\.xml$/m);

    const sitemap = await (await request.get("/sitemap.xml")).text();
    expect(sitemap.match(/<loc>/g)).toHaveLength(1);
  });
});

test.describe("the old addresses", () => {
  for (const { from, to } of REDIRECTS) {
    test(`${from} leads to ${to}`, async ({ page }) => {
      await page.goto(from);
      await expect(page).toHaveURL(new RegExp(`${to.replace("/", "\\/")}$`));
    });
  }
});

test.describe("a pasted link to the site", () => {
  test("has a title, a description, one address and a 1200 by 630 picture", async ({ page, request }) => {
    await page.goto("/");
    const tag = (property: string) => page.locator(`meta[property="${property}"]`).getAttribute("content");

    expect(await tag("og:title")).toBeTruthy();
    expect(await tag("og:description")).toBeTruthy();
    expect(await tag("og:url")).toBeTruthy();
    expect(await page.locator('meta[name="twitter:card"]').getAttribute("content")).toBe("summary_large_image");
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);

    // The tag holds the published address. Ask this server for the same file.
    const picture = new URL((await tag("og:image")) ?? "");
    const png = await (await request.get(picture.pathname + picture.search)).body();
    // A PNG states its width and height at bytes 16 and 20.
    expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([1200, 630]);
    expect(await tag("og:image:alt")).toBeTruthy();
  });

  test("tells search engines who the page is about", async ({ page }) => {
    await page.goto("/");
    const text = await page.locator('script[type="application/ld+json"]').textContent();
    const data = JSON.parse(text ?? "");
    expect(data["@type"]).toBe("ProfilePage");
    expect(data.mainEntity["@type"]).toBe("Person");
    expect(data.mainEntity.name).toBeTruthy();
  });

  test("keeps the résumé sheet out of search", async ({ page }) => {
    await page.goto("/resume");
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
  });
});

test.describe("the theme button", () => {
  test("switches the page and the browser's bars together", async ({ page }) => {
    await page.goto("/");
    const html = page.locator("html");
    const bars = page.locator('meta[name="theme-color"]');
    await expect(html).toHaveAttribute("data-theme", "light");
    await expect(bars).toHaveAttribute("content", THEME_COLOR.light);

    await page.locator("[data-theme-toggle]").click();
    await expect(html).toHaveAttribute("data-theme", "dark");
    await expect(bars).toHaveAttribute("content", THEME_COLOR.dark);

    // The switch lasts for the visit: a reload stays dark, bars included.
    await page.reload();
    await expect(html).toHaveAttribute("data-theme", "dark");
    await expect(bars).toHaveAttribute("content", THEME_COLOR.dark);

    await page.locator("[data-theme-toggle]").click();
    await expect(html).toHaveAttribute("data-theme", "light");
    await expect(bars).toHaveAttribute("content", THEME_COLOR.light);
  });
});
