import type { MetadataRoute } from "next";
import { build, getSiteUrl } from "@/lib/site";

/**
 * The site is one page, so the sitemap has one address. /resume is only the
 * sheet the PDF is printed from and stays out of search (see its metadata).
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${getSiteUrl()}/`,
      // The build's own date, fixed when the site is built.
      ...(build.date ? { lastModified: build.date } : {}),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
