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
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

/** MDX is imported by the case-study route, not used for file-based pages. */
const withMDX = createMDX({});

export default withMDX(nextConfig);
