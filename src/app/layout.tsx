import type { Metadata } from "next";
import { Inter, Nunito } from "next/font/google";
import { Reactions } from "@/components/reactions";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { profile } from "@/content";
import { themeScript } from "@/lib/theme";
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
  title: {
    default: `${profile.name} · ${profile.title}`,
    template: `%s · ${profile.name}`,
  },
  description: `${profile.headline} ${profile.subline}`,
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
