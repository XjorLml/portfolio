import { buildResume } from "@/lib/resume";

/** Reads only build-time content, so it is prerendered as a static file. */
export function GET() {
  return new Response(`${JSON.stringify(buildResume(), null, 2)}\n`, {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
}
