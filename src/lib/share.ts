import type { Metadata } from "next";
import { profile } from "@/content";

/**
 * What a pasted link shows, apart from the title, the description and the
 * picture: Next fills those in from each page and from app/opengraph-image.tsx.
 * A page that sets its own openGraph replaces the layout's whole, so it spreads
 * this one first.
 */
export const openGraph: NonNullable<Metadata["openGraph"]> = {
  type: "website",
  siteName: profile.name,
  locale: "en_US",
};
