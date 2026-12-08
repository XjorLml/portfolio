/**
 * Prints the /resume page to public/resume.pdf, the file the hero's Résumé
 * button downloads. Run it after the résumé's content changes:
 *
 *   pnpm resume:pdf            build the site, then print
 *   pnpm resume:pdf --no-build print from the build that is already there
 *
 * It starts the built site on a free port, prints the page with headless
 * Chrome, stops the site, and fails if the result is not exactly one page.
 *
 * Chrome is looked for in CHROME_PATH, then in Playwright's browsers, then in
 * the usual install places. Under WSL a Windows chrome.exe works too.
 */
import { spawn, spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync, statSync } from "node:fs";
import { createServer } from "node:net";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "public", "resume.pdf");
const next = join(root, "node_modules", "next", "dist", "bin", "next");

function fail(message) {
  console.error(`resume:pdf: ${message}`);
  process.exit(1);
}

async function findChrome() {
  const places = [
    process.env.CHROME_PATH,
    await import("@playwright/test").then((pw) => pw.chromium.executablePath()).catch(() => undefined),
    "/usr/bin/google-chrome",
    "/usr/bin/google-chrome-stable",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "/mnt/c/Program Files/Google/Chrome/Application/chrome.exe",
  ];
  return places.find((place) => place && existsSync(place));
}

/** A Windows program started from WSL needs Windows paths. */
const fromWsl = (chrome) => process.platform === "linux" && chrome.endsWith(".exe");
const wslpath = (flag, path) => spawnSync("wslpath", [flag, path], { encoding: "utf8" }).stdout.trim() || path;
const forChrome = (chrome, path) => (fromWsl(chrome) ? wslpath("-w", path) : path);

/** A throwaway browser profile, so a Chrome that is already open is left alone. Windows keeps its own on its own disk. */
function tempProfile(chrome) {
  if (!fromWsl(chrome)) return mkdtempSync(join(tmpdir(), "resume-pdf-"));
  const temp = spawnSync("cmd.exe", ["/c", "echo %TEMP%"], { encoding: "utf8", cwd: "/mnt/c" }).stdout.trim();
  return join(wslpath("-u", temp || "C:\\Windows\\Temp"), `resume-pdf-${process.pid}`);
}

function freePort() {
  return new Promise((done, failed) => {
    const probe = createServer();
    probe.once("error", failed);
    probe.listen(0, () => {
      const { port } = probe.address();
      probe.close(() => done(port));
    });
  });
}

async function answers(url, tries = 60) {
  for (let i = 0; i < tries; i += 1) {
    try {
      if ((await fetch(url)).ok) return true;
    } catch {
      // Not up yet.
    }
    await new Promise((wait) => setTimeout(wait, 500));
  }
  return false;
}

/** Pages in a PDF: its page objects, not the /Pages tree that holds them. */
const pageCount = (pdf) => (pdf.toString("latin1").match(/\/Type\s*\/Page(?![a-zA-Z])/g) ?? []).length;

const chrome = await findChrome();
if (!chrome) fail("no Chrome found. Set CHROME_PATH to a Chrome or Chromium program.");

if (!process.argv.includes("--no-build")) {
  const built = spawnSync(process.execPath, [next, "build"], { cwd: root, stdio: "inherit" });
  if (built.status !== 0) fail("the build failed, so nothing was printed.");
}

const port = await freePort();
const site = spawn(process.execPath, [next, "start", "-p", String(port), "-H", "0.0.0.0"], {
  cwd: root,
  stdio: ["ignore", "ignore", "inherit"],
});
const profile = tempProfile(chrome);
let problem = "";

try {
  const url = `http://localhost:${port}/resume`;
  if (!(await answers(url))) throw new Error("the site did not start.");

  const before = existsSync(out) ? statSync(out).mtimeMs : 0;
  const printed = spawnSync(
    chrome,
    [
      "--headless=new",
      "--disable-gpu",
      "--no-first-run",
      `--user-data-dir=${forChrome(chrome, profile)}`,
      "--no-pdf-header-footer",
      "--virtual-time-budget=8000", // time for the fonts to arrive
      `--print-to-pdf=${forChrome(chrome, out)}`,
      url,
    ],
    { stdio: ["ignore", "ignore", "pipe"], encoding: "utf8", timeout: 120_000 },
  );
  if (printed.status !== 0) throw new Error(`Chrome could not print the page.\n${printed.stderr ?? ""}`);
  if (!existsSync(out)) throw new Error("Chrome wrote no file.");

  if (statSync(out).mtimeMs === before) throw new Error("Chrome did not write the file.");

  const pdf = readFileSync(out);
  const pages = pageCount(pdf);
  if (pages !== 1) throw new Error(`the résumé printed on ${pages} pages. It has to fit one: shorten it.`);
  console.log(`resume:pdf: wrote public/resume.pdf (1 page, ${Math.round(pdf.length / 1024)} KB)`);
} catch (error) {
  problem = error instanceof Error ? error.message : String(error);
} finally {
  site.kill();
  rmSync(profile, { recursive: true, force: true });
}

if (problem) fail(problem);
