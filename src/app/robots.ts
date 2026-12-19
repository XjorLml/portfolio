import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site";

/**
 * Everything may be crawled on the published site. A Vercel preview is a
 * draft of it under another address, so crawlers are kept out of those.
 */
export default function robots(): MetadataRoute.Robots {
  const preview = process.env.VERCEL_ENV !== undefined && process.env.VERCEL_ENV !== "production";
  if (preview) return { rules: { userAgent: "*", disallow: "/" } };

  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${getSiteUrl()}/sitemap.xml`,
  };
}
