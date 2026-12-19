import { existsSync } from "node:fs";
import { join } from "node:path";

/** The portrait is always this file under public/: next.config.ts fingerprints it by name. */
export const PORTRAIT = "/profile.jpg";

/** Where the file is on disk, for code that reads it when the site is built. */
export const portraitFile = () => join(process.cwd(), "public", PORTRAIT);

/** Whether the picture is there. Checked when the site is built. */
export const hasPortrait = () => existsSync(portraitFile());
