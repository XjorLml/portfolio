import { execSync } from "node:child_process";
import createMDX from "@next/mdx";
import type { NextConfig } from "next";

/** Short commit hash for the footer build stamp. Vercel provides it; locally, ask git. */
function commitSha(): string {
  const fromVercel = process.env.VERCEL_GIT_COMMIT_SHA;
  if (fromVercel) return fromVercel.slice(0, 7);
  try {
    return execSync("git rev-parse --short HEAD", { stdio: ["ignore", "pipe", "ignore"] })
      .toString()
      .trim();
  } catch {
    return "dev";
  }
}

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  env: {
    BUILD_SHA: commitSha(),
    BUILD_DATE: new Date().toISOString(),
  },
  /**
   * The site is one page now. The addresses it used to have, and the ones a
   * reader might guess, lead to the matching section. They are temporary
   * redirects because the case studies are meant to come back at /work.
   */
  async redirects() {
    return [
      { source: "/projects", destination: "/#projects", permanent: false },
      { source: "/experience", destination: "/#experience", permanent: false },
      { source: "/about", destination: "/#about", permanent: false },
      { source: "/contact", destination: "/#contact", permanent: false },
      { source: "/work", destination: "/#projects", permanent: false },
      { source: "/work/:slug", destination: "/#projects", permanent: false },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

/** MDX is for the case-study bodies, which are archived for now (src/content/work.ts). */
const withMDX = createMDX({});

export default withMDX(nextConfig);
