import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PathLine } from "@/components/path-line";
import { getCaseStudies, getCaseStudy } from "@/content";
import { formatPeriod } from "@/lib/site";

/** Every published case study is prerendered. Any other slug reaches notFound(). */
export function generateStaticParams() {
  return getCaseStudies().map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const study = getCaseStudy((await params).slug);
  if (!study) return {};
  return { title: study.title, description: study.summary };
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const { default: Body } = await import(`@/content/work/${study.slug}.mdx`);

  return (
    <article className="pt-section">
      <p className="font-mono text-meta">
        <Link href="/work" className="text-muted no-underline hover:text-ink">
          <span aria-hidden="true">← </span>Work
        </Link>
      </p>
      <h1 className="mt-4 text-hero font-semibold">{study.title}</h1>
      <div className="mt-3">
        <PathLine line={study.pathLine} />
      </div>

      <dl className="mt-8 grid grid-cols-[6rem_1fr] gap-x-3 gap-y-1 border-y border-rule py-4 text-[0.9375rem]">
        <dt className="font-mono text-meta text-muted">Where</dt>
        <dd>{study.where}</dd>
        <dt className="font-mono text-meta text-muted">When</dt>
        <dd>{formatPeriod(study.start, study.end)}</dd>
        <dt className="font-mono text-meta text-muted">Stack</dt>
        <dd>{study.stack.join(", ")}</dd>
        {study.notes.length > 0 && (
          <>
            <dt className="font-mono text-meta text-muted">Note</dt>
            <dd>{study.notes.join(" ")}</dd>
          </>
        )}
      </dl>

      <div className="mt-2">
        <Body />
      </div>

      <p className="mt-12 font-mono text-meta">
        <Link href="/work" className="text-accent underline">
          All work and projects
        </Link>
      </p>
    </article>
  );
}
