import { defineConfig } from "vitest/config";

/**
 * Unit tests: the rules the content has to keep, and the small functions that
 * turn it into text. They read TypeScript only, so they run in Node with no
 * browser. The browser tests are Playwright's, under e2e/.
 */
export default defineConfig({
  // "@/..." means src/..., as tsconfig.json says.
  resolve: { tsconfigPaths: true },
  test: {
    environment: "node",
    include: ["src/**/*.test.ts"],
  },
});
