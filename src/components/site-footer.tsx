import { build, formatDay, getSiteUrl } from "@/lib/site";

export function SiteFooter() {
  const deployed = formatDay(build.date);
  const host = getSiteUrl().replace(/^https?:\/\//, "");

  return (
    <footer className="mt-section border-t border-rule print:hidden">
      <div className="mx-auto flex max-w-measure flex-wrap justify-between gap-x-6 gap-y-1 px-5 py-6 font-mono text-meta text-muted">
        <p>
          {deployed && <>Deployed {deployed} · </>}
          commit {build.sha}
        </p>
        <p>
          <span aria-hidden="true">$ </span>
          <span className="sr-only">Get my résumé as JSON: </span>
          <code>curl {host}/resume.json</code>
        </p>
      </div>
    </footer>
  );
}
