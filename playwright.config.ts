import { defineConfig, devices } from "@playwright/test";

/**
 * The smoke test (e2e/) runs against the built site, never the dev server:
 * build first with `pnpm build`, then `pnpm test:e2e`. Playwright starts
 * `next start` itself, on a port of its own so a dev server on 3000 is left
 * alone, and stops it when the tests end.
 */
const port = Number(process.env.E2E_PORT ?? 3210);
const baseURL = `http://127.0.0.1:${port}`;

export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  // A test left on .only must not pass CI by skipping the rest.
  forbidOnly: Boolean(process.env.CI),
  reporter: process.env.CI ? [["github"], ["list"]] : "list",
  use: { baseURL },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    // A phone, for the narrow layout. Still Chromium, so one browser download covers both.
    { name: "phone", use: { ...devices["Pixel 7"] } },
  ],
  webServer: {
    command: `pnpm exec next start -p ${port}`,
    url: baseURL,
    // Always the build that was just made, not a server left running from before.
    reuseExistingServer: false,
    timeout: 60_000,
  },
});
