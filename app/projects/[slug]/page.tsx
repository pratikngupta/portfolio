import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import "@/app/sub.css";
import SubHeader, { SubFooter } from "@/components/SubHeader";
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
    <div className="sub">
      <SubHeader />
      <main className="sub-main sub-main--narrow">
        <Link href="/projects" className="sub-back">
          ← Projects
        </Link>
        <h1 className="sub-title">{project.title}</h1>

        <dl className="sub-facts">
          {project.date && (
            <div>
              <dt>Date</dt>
              <dd>{project.date}</dd>
            </div>
          )}
          {tags.length > 0 && (
            <div>
              <dt>Stack</dt>
              <dd>
                <ul className="sub-tags">
                  {tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </dd>
            </div>
          )}
          {(link || github) && (
            <div>
              <dt>Links</dt>
              <dd className="sub-links">
                {link && (
                  <a href={link} target="_blank" rel="noopener noreferrer" className="sub-link">
                    Live ↗
                  </a>
                )}
                {github && (
                  <a href={github} target="_blank" rel="noopener noreferrer" className="sub-link">
                    Source ↗
                  </a>
                )}
              </dd>
            </div>
          )}
        </dl>

        {project.coverImage && (
          <figure className="sub-plate">
            <Image
              src={project.coverImage}
              alt={`${project.title} interface`}
              width={1911}
              height={1265}
              className="h-auto w-full"
              sizes="(max-width: 1240px) 100vw, 1240px"
            />
            <figcaption>{project.title}</figcaption>
          </figure>
        )}

        <div className="prose">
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
      </main>
      <SubFooter />
    </div>
  );
}
