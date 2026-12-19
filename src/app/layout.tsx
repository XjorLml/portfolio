import type { Metadata, Viewport } from "next";
import { Inter, Nunito } from "next/font/google";
import { Reactions } from "@/components/reactions";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { profile } from "@/content";
import { openGraph } from "@/lib/share";
import { getSiteUrl } from "@/lib/site";
import { THEME_COLOR, themeScript } from "@/lib/theme";
import "./globals.css";

/** Every page is produced at build time. The build fails if one tries to render per request. */
export const ensureStatic = "navigation";

/** Reading text. */
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

/** Display text is always extra-bold italic, so that is the only face loaded. */
const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: "800",
  style: "italic",
  display: "swap",
});

export const metadata: Metadata = {
  // Every address in the tags below is made whole against this one. Set SITE_URL (lib/site.ts).
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: `${profile.name} · ${profile.title}`,
    template: `%s · ${profile.name}`,
  },
  description: `${profile.headline} ${profile.subline}`,
  // What a pasted link shows. The title and description come from each page,
  // and the picture is app/opengraph-image.tsx.
  openGraph,
  twitter: { card: "summary_large_image" },
};

/** The page opens light, so the browser's bars start in the light paper colour. The theme button keeps them in step. */
export const viewport: Viewport = {
  themeColor: THEME_COLOR.light,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // Light on every visit. The head script only re-applies a switch to dark
    // made earlier in the same visit. data-scroll-behavior tells the router
    // that jumps scroll smoothly, so its own page changes do not.
    <html
      lang="en"
      data-theme="light"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${nunito.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a className="skip-link pill" href="#main">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <Reactions />
      </body>
    </html>
  );
}
