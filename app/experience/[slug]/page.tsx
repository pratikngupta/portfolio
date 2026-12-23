import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { getAllExperiences, getExperienceBySlug } from "@/lib/experience";

export function generateStaticParams() {
  return getAllExperiences().map((e) => ({ slug: e.slug }));
}

const stripLeadingH1 = (md: string) => md.replace(/^\s*#\s+[^\n]*\n+/, "");

export default async function ExperiencePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const exp = getExperienceBySlug(slug);
  if (!exp) notFound();

  const tags = exp.tags ?? [];
  const link = exp.link && exp.link !== "#" ? exp.link : null;

  return (
    <article className="px-5 py-10 md:px-10 md:py-14">
      <Link
        href="/experience"
        className="group mb-8 inline-flex items-center gap-1.5 font-mono text-[11px] font-bold tracking-[0.12em] text-ink-2 hover:text-mark"
      >
        <ArrowLeft
          className="size-3.5 transition-transform group-hover:-translate-x-0.5"
          strokeWidth={2.5}
        />
        BACK TO RECORD
      </Link>

      <p className="font-mono text-[12px] font-bold tracking-[0.14em] text-annotation">
        {exp.company.toUpperCase()}
      </p>
      <h1 className="mt-2 text-[clamp(2rem,4.5vw,3.25rem)] font-black leading-[1.02] tracking-[-0.03em]">
        {exp.title}
      </h1>

      <dl className="mt-8 border-t-2 border-ink">
        <div className="grid grid-cols-[96px_1fr] items-baseline gap-3 border-b border-rule py-3">
          <dt className="font-mono text-[11px] font-bold tracking-[0.12em] text-annotation">
            DATES
          </dt>
          <dd className="font-mono text-[14px] text-ink-2">{exp.date}</dd>
        </div>
        {tags.length > 0 && (
          <div className="grid grid-cols-[96px_1fr] items-baseline gap-3 border-b border-rule py-3">
            <dt className="font-mono text-[11px] font-bold tracking-[0.12em] text-annotation">
              STACK
            </dt>
            <dd className="flex flex-wrap gap-2">
              {tags.map((t) => (
                <span
                  key={t}
                  className="border border-rule bg-paper-deep px-2 py-0.5 font-mono text-[11px] tracking-wide text-ink-2"
                >
                  {t}
                </span>
              ))}
            </dd>
          </div>
        )}
        {link && (
          <div className="grid grid-cols-[96px_1fr] items-baseline gap-3 border-b border-rule py-3">
            <dt className="font-mono text-[11px] font-bold tracking-[0.12em] text-annotation">
              LINK
            </dt>
            <dd>
              <a
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 text-[14px] font-semibold underline decoration-2 underline-offset-4 hover:text-mark"
              >
                VISIT
                <ExternalLink
                  className="size-3.5 text-annotation group-hover:text-mark"
                  strokeWidth={2.5}
                />
              </a>
            </dd>
          </div>
        )}
      </dl>

      <div className="prose mt-10">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>
          {stripLeadingH1(exp.content)}
        </ReactMarkdown>
      </div>
    </article>
  );
}