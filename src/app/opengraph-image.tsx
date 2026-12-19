import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/content";
import { hasPortrait, portraitFile } from "@/lib/portrait";

/**
 * The picture a link to the site shows when it is pasted into a chat, a post
 * or a job application: 1200 by 630, drawn from the same profile as the page
 * and in its look (white paper, indigo ink, a hard lavender shadow, the
 * highlight band behind the headline's closing words).
 *
 * It is made once, when the site is built. The drawing engine behind
 * ImageResponse knows flexbox and little else, and cannot read the site's
 * CSS, so the colours here are the light theme's tokens from globals.css,
 * written out.
 */

const INK = "#1d1a4a"; // --ink
const INK_2 = "#4a4680"; // --ink-2
const SOFT = "#b8b3ff"; // --soft
const PAPER = "#ffffff"; // --paper

export const alt = `${profile.name}. ${profile.headline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Read once, when the module loads: none of it depends on the request.
// The fonts are Latin subsets of the two faces the site uses (assets/fonts/README.md).
const fonts = join(process.cwd(), "assets", "fonts");
const nunito = await readFile(join(fonts, "Nunito-ExtraBoldItalic.latin.ttf"));
const inter = await readFile(join(fonts, "Inter-SemiBold.latin.ttf"));
const portrait = hasPortrait()
  ? `data:image/jpeg;base64,${await readFile(portraitFile(), "base64")}`
  : undefined;

/** The headline as words, with the marked phrase kept whole so its band is one piece. */
function headlineParts(): { text: string; marked: boolean }[] {
  const { headline, headlineMark } = profile;
  const at = headlineMark ? headline.lastIndexOf(headlineMark) : -1;
  const words = (text: string) =>
    text
      .split(/\s+/)
      .filter(Boolean)
      .map((word) => ({ text: word, marked: false }));
  if (!headlineMark || at < 0) return words(headline);
  return [
    ...words(headline.slice(0, at)),
    { text: headlineMark, marked: true },
    ...words(headline.slice(at + headlineMark.length)),
  ];
}

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 76px",
        background: PAPER,
        color: INK,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", width: portrait ? 640 : 1000 }}>
        <div style={{ display: "flex", fontFamily: "Nunito", fontStyle: "italic", fontWeight: 800, fontSize: 38 }}>
          {profile.name}
        </div>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            columnGap: 17,
            marginTop: 26,
            fontFamily: "Nunito",
            fontStyle: "italic",
            fontWeight: 800,
            fontSize: 70,
            lineHeight: 1.08,
            letterSpacing: -1.4,
          }}
        >
          {headlineParts().map((part, index) => (
            <div
              key={index}
              style={{
                display: "flex",
                ...(part.marked
                  ? {
                      // The same flat band as the page's highlight: no fade.
                      backgroundImage: `linear-gradient(transparent 56%, ${SOFT} 56%, ${SOFT} 92%, transparent 92%)`,
                      padding: "0 8px",
                      margin: "0 -8px",
                    }
                  : {}),
              }}
            >
              {part.text}
            </div>
          ))}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 34,
            fontFamily: "Inter",
            fontWeight: 600,
            fontSize: 28,
            color: INK_2,
          }}
        >
          {`${profile.title} · ${profile.locationShort}`}
        </div>
      </div>

      {portrait && (
        // The portrait as a panel: a thick ink outline and a hard shadow, tilted a little.
        <div style={{ display: "flex", position: "relative", width: 344, height: 430, transform: "rotate(2deg)" }}>
          <div
            style={{
              position: "absolute",
              left: 16,
              top: 18,
              width: 344,
              height: 430,
              background: SOFT,
            }}
          />
          <img
            src={portrait}
            alt=""
            width={344}
            height={430}
            style={{ position: "absolute", left: 0, top: 0, border: `7px solid ${INK}`, objectFit: "cover" }}
          />
        </div>
      )}
    </div>,
    {
      ...size,
      fonts: [
        { name: "Nunito", data: nunito, style: "italic", weight: 800 },
        { name: "Inter", data: inter, style: "normal", weight: 600 },
      ],
    },
  );
}
