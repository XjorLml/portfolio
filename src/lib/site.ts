/** The site's canonical origin. Set SITE_URL once there is a domain. */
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

/** "Aug 2025 – now", "Dec 2024 – Aug 2025", or "Nov 2026" when start and end match. */
export function formatPeriod(start: string, end?: string): string {
  if (end === start) return formatMonth(start);
  return `${formatMonth(start)} – ${end ? formatMonth(end) : "now"}`;
}

/** ISO timestamp → "4 Dec 2026", in Manila time. */
export function formatDay(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  const manila = new Date(date.getTime() + 8 * 60 * 60 * 1000);
  return `${manila.getUTCDate()} ${MONTHS[manila.getUTCMonth()]} ${manila.getUTCFullYear()}`;
}
