/** The site's canonical origin. Production builds get SITE_URL from .env.production. */
export function getSiteUrl(): string {
  if (process.env.SITE_URL) return process.env.SITE_URL.replace(/\/$/, "");
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  return "http://localhost:3000";
}

/** Read at build time (see next.config.ts). */
export const build = {
  sha: process.env.BUILD_SHA ?? "dev",
  date: process.env.BUILD_DATE ?? "",
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "2025-08" → "Aug 2025". Formatted by hand so server and browser always agree. */
export function formatMonth(month: string): string {
  const [year, m] = month.split("-");
  return `${MONTHS[Number(m) - 1]} ${year}`;
}

/**
 * "Aug 2025 – now", "Dec 2024 – Aug 2025", "Jun – Jul 2026" within one year,
 * or "Nov 2026" when start and end match. `open` is the word for a period
 * with no end.
 */
export function formatPeriod(start: string, end?: string, open = "now"): string {
  if (end === start) return formatMonth(start);
  if (!end) return `${formatMonth(start)} – ${open}`;
  const sameYear = start.slice(0, 4) === end.slice(0, 4);
  return `${sameYear ? MONTHS[Number(start.slice(5)) - 1] : formatMonth(start)} – ${formatMonth(end)}`;
}

/** "2023-04", "2025-06" → "2023 – 2025". For the résumé, where months are noise. */
export function formatYears(start: string, end: string): string {
  const [from, to] = [start.slice(0, 4), end.slice(0, 4)];
  return from === to ? from : `${from} – ${to}`;
}

/** ISO timestamp → "4 Dec 2026", in Manila time. */
export function formatDay(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  const manila = new Date(date.getTime() + 8 * 60 * 60 * 1000);
  return `${manila.getUTCDate()} ${MONTHS[manila.getUTCMonth()]} ${manila.getUTCFullYear()}`;
}
