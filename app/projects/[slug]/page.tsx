import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { getAllProjects, getProjectBySlug } from "@/lib/projects";
import Mermaid from "@/components/Mermaid";

export function generateStaticParams() {
  return getAllProjects().map((p) => ({ slug: p.slug }));
}

const stripLeadingH1 = (md: string) => md.replace(/^\s*#\s+[^\n]*\n+/, "");

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const tags = project.tags ?? [];
  const link = project.link && project.link !== "#" ? project.link : null;
  const github =
    project.github && project.github !== "#" ? project.github : null;

  return (
    <article className="px-5 py-10 md:px-10 md:py-14">
      <Link
        href="/projects"
        className="group mb-8 inline-flex items-center gap-1.5 font-mono text-[11px] font-bold tracking-[0.12em] text-ink-2 hover:text-mark"
      >
        <ArrowLeft
          className="size-3.5 transition-transform group-hover:-translate-x-0.5"
          strokeWidth={2.5}
        />
        BACK TO REGISTER
      </Link>

      <h1 className="text-[clamp(2.2rem,5vw,3.5rem)] font-black leading-[1.0] tracking-[-0.03em]">
        {project.title}
      </h1>

      <dl className="mt-8 border-t-2 border-ink">
        {project.date && (
          <div className="grid grid-cols-[96px_1fr] items-baseline gap-3 border-b border-rule py-3">
            <dt className="font-mono text-[11px] font-bold tracking-[0.12em] text-annotation">
              DATE
            </dt>
            <dd className="font-mono text-[14px] text-ink-2">{project.date}</dd>
          </div>
        )}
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
        {(link || github) && (
          <div className="grid grid-cols-[96px_1fr] items-baseline gap-3 border-b border-rule py-3">
            <dt className="font-mono text-[11px] font-bold tracking-[0.12em] text-annotation">
              LINKS
            </dt>
            <dd className="flex flex-wrap gap-5">
              {link && (
                <a
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-[14px] font-semibold underline decoration-2 underline-offset-4 hover:text-mark"
                >
                  LIVE
                  <ExternalLink
                    className="size-3.5 text-annotation group-hover:text-mark"
                    strokeWidth={2.5}
                  />
                </a>
              )}
              {github && (
                <a
                  href={github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-[14px] font-semibold underline decoration-2 underline-offset-4 hover:text-mark"
                >
                  SOURCE
                  <ExternalLink
                    className="size-3.5 text-annotation group-hover:text-mark"
                    strokeWidth={2.5}
                  />
                </a>
              )}
            </dd>
          </div>
        )}
      </dl>

      {project.coverImage && (
        <figure className="plate mt-10">
          <Image
            src={project.coverImage}
            alt={`${project.title} interface`}
            width={1911}
            height={1265}
            className="h-auto w-full"
            sizes="(max-width: 1240px) 100vw, 1240px"
          />
          <figcaption className="plate-caption">
            FIG. 1 — {project.title.toUpperCase()}
          </figcaption>
        </figure>
      )}

      <div className="prose mt-10">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{
            code({ className, children }) {
              const match = /language-(\w+)/.exec(className || "");
              if (match?.[1] === "mermaid") {
                return <Mermaid chart={String(children).replace(/\n$/, "")} />;
              }
              return <code className={className}>{children}</code>;
            },
          }}
        >
          {stripLeadingH1(project.content)}
        </ReactMarkdown>
      </div>
    </article>
  );
}