import { Arrow } from "@/components/arrow";
import { build, formatDay } from "@/lib/site";

export function SiteFooter() {
  const deployed = formatDay(build.date);

  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="bar">
          <span>
            {deployed && <>Deployed {deployed} · </>}
            <code>{build.sha}</code>
          </span>
          <span>
            <a href="/resume.json">
              <span className="sr-only">My résumé as JSON: </span>
              <code>/resume.json</code>
            </a>
          </span>
          <span>
            Reactions: <a href="https://github.com/finktheartist/sakuga-vfx">Sakuga VFX</a>, MIT
          </span>
          <span>
            <a href="#top">
              Back to top <Arrow to="up" />
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
