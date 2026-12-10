import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import { Fragment } from "react";
import { profile, showTodos } from "@/content";
import { words } from "@/reactions/words";

/** The portrait is always this file under public/: next.config.ts fingerprints it by name. */
const PHOTO = "/profile.jpg";

/** Whether the picture is there. Checked when the page is built. */
const hasPhoto = () => existsSync(join(process.cwd(), "public", PHOTO));

/** The headline, with a flat highlight band behind its closing words. */
function Headline() {
  const { headline, headlineMark } = profile;
  const at = headlineMark ? headline.lastIndexOf(headlineMark) : -1;
  if (!headlineMark || at < 0) return <h1>{headline}</h1>;
  return (
    <h1>
      {headline.slice(0, at)}
      <mark>{headlineMark}</mark>
      {headline.slice(at + headlineMark.length)}
    </h1>
  );
}

/**
 * The profile: my portrait as a manga panel with ゴゴゴ across it. The picture
 * is public/profile.jpg, drawn from a photo by pnpm portrait. Until that file
 * exists development shows a dashed box in its place, like any other TODO,
 * and the published site shows nothing.
 */
function Portrait() {
  if (hasPhoto()) {
    // The fingerprint makes a redrawn picture a new address, so no cache serves the old one.
    const version = process.env.PORTRAIT_VERSION;
    const { w, h, path } = words.gogo;
    return (
      <div className="portrait">
        <p className="portrait-frame">
          <Image
            src={version ? `${PHOTO}?v=${version}` : PHOTO}
            alt={`Portrait of ${profile.name}`}
            width={320}
            height={400}
            preload
          />
        </p>
        {/* ゴゴゴ, still: decoration on the panel. */}
        <svg className="portrait-sfx" viewBox={`0 0 ${w} ${h}`} aria-hidden="true">
          <path d={path} />
        </svg>
      </div>
    );
  }
  if (!showTodos) return null;
  return (
    <div className="portrait">
      <p className="portrait-frame need" title={`Run pnpm portrait, or add the picture as public${PHOTO}`}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="9" r="3.5" />
          <path d="M5 19.5c1.1-3.5 3.7-5.25 7-5.25s5.9 1.75 7 5.25" />
        </svg>
        <b>photo</b>
      </p>
    </div>
  );
}

/**
 * The line under the headline: my motto, or the subline when there is none.
 * Each sentence is its own span, so it keeps to its own line where there is
 * room.
 */
function Lede() {
  const line = profile.motto ?? profile.subline;
  const sentences = line.split(/(?<=[.!?])\s+/);
  return (
    <p className="lede">
      {sentences.map((sentence, i) => (
        <Fragment key={sentence}>
          {i > 0 ? " " : null}
          <span>{sentence}</span>
        </Fragment>
      ))}
    </p>
  );
}

/** The top of the page: who I am and how to reach me, beside my portrait. */
export function Hero() {
  // With no portrait to show, the words have the hero to themselves.
  const solo = !hasPhoto() && !showTodos;

  return (
    <div className={solo ? "hero solo" : "hero"} data-nav="top">
      <Portrait />
      <div className="hero-text">
        <Headline />
        <Lede />
        <p className="where">
          {profile.locationShort} · {profile.timezone}
        </p>
        <p className="actions">
          {/* The one big reaction on the site. */}
          <rx-link variant="primary">
            <a className="sk-btn primary" href={`mailto:${profile.email}`}>
              Email me
            </a>
          </rx-link>
          {/* The résumé is a file: public/resume.pdf, printed from /resume by pnpm resume:pdf. */}
          <rx-link>
            <a className="sk-btn" href="/resume.pdf" download={`${profile.name.replace(/\s+/g, "-")}-Resume.pdf`}>
              <svg className="dl-icon" viewBox="0 0 20 20" aria-hidden="true">
                <path d="M10 3v9.5M6 8.75l4 4 4-4M4 16.5h12" />
              </svg>
              <span className="sr-only">Download </span>Résumé
            </a>
          </rx-link>
        </p>
      </div>
    </div>
  );
}
