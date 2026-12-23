import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import Mermaid from "@/components/Mermaid";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { getAllProjects, getProjectBySlug } from "@/lib/projects";
import { getHomeData } from "@/lib/site-data";
import { getAllPosts } from "@/lib/blog";
import "../../home.css";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const withBasePath = (assetPath: string) =>
  assetPath.startsWith("/") ? `${BASE_PATH}${assetPath}` : assetPath;

const stripLeadingH1 = (md: string) => md.replace(/^\s*#\s+[^\n]*\n+/, "");

export function generateStaticParams() {
  return getAllProjects().map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project not found — Pratik Gupta" };
  }

  return {
    title: `${project.title} — Pratik Gupta`,
    description: project.outcome || project.description,
    openGraph: {
      title: `${project.title} — Pratik Gupta`,
      description: project.outcome || project.description,
      type: "article",
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const data = getHomeData();
  const posts = getAllPosts();
  const ordered = getAllProjects().sort((a, b) => {
    if (a.featured && !b.featured) return -1;
    if (!a.featured && b.featured) return 1;
    if (a.featured && b.featured) {
      return (a.order ?? 999) - (b.order ?? 999);
    }
    return (b.date ?? "").localeCompare(a.date ?? "");
  });
  const currentIndex = ordered.findIndex((p) => p.slug === project.slug);
  const prevProject = currentIndex > 0 ? ordered[currentIndex - 1] : null;
  const nextProject =
    currentIndex >= 0 && currentIndex < ordered.length - 1
      ? ordered[currentIndex + 1]
      : null;

  const hasLive = Boolean(project.link && project.link !== "#");
  const hasGithub = Boolean(project.github && project.github !== "#");

  return (
    <div className="home">
      <a className="skip-link" href="#case-study">
        Skip to content
      </a>

      <SiteHeader name={data.name} hasNotes={posts.length > 0} onSubpage />

      <main id="case-study">
        <article className="piece case-study">
          <p className="breadcrumb">
            <Link href="/projects">← All projects</Link>
          </p>

          <h1 className="ts-title subpage-title">{project.title}</h1>
          {project.description && (
            <p className="lede">{project.description}</p>
          )}

          <dl className="case-meta">
            {project.role && (
              <div>
                <dt>Role</dt>
                <dd>{project.role}</dd>
              </div>
            )}
            {project.date && (
              <div>
                <dt>Date</dt>
                <dd>{project.date.slice(0, 7)}</dd>
              </div>
            )}
            {project.outcome && (
              <div>
                <dt>Outcome</dt>
                <dd>{project.outcome}</dd>
              </div>
            )}
          </dl>

          {!!project.tags?.length && (
            <ul className="tags" aria-label="Technologies used">
              {project.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          )}

          {(hasLive || hasGithub) && (
            <div className="case-actions">
              {hasLive && (
                <a
                  className="ts-button"
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View live ↗
                </a>
              )}
              {hasGithub && (
                <a
                  className={hasLive ? "ts-button-secondary" : "ts-button"}
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View source ↗
                </a>
              )}
            </div>
          )}

          {project.coverImage && (
            <figure className="archive-cover case-cover">
              <Image
                src={withBasePath(project.coverImage)}
                alt={`${project.title} interface`}
                width={1911}
                height={1265}
                sizes="(max-width: 1240px) 100vw, 1080px"
                priority
              />
              <figcaption>{project.title}</figcaption>
            </figure>
          )}

          <div className="prose case-prose">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                code({ className, children }) {
                  const match = /language-(\w+)/.exec(className || "");
                  if (match?.[1] === "mermaid") {
                    return (
                      <Mermaid chart={String(children).replace(/\n$/, "")} />
                    );
                  }
                  return <code className={className}>{children}</code>;
                },
              }}
            >
              {stripLeadingH1(project.content)}
            </ReactMarkdown>
          </div>

          <nav className="case-pager" aria-label="More projects">
            <div>
              {prevProject && (
                <Link href={`/projects/${prevProject.slug}`}>
                  <span>Previous project</span>
                  <strong>← {prevProject.title}</strong>
                </Link>
              )}
            </div>
            <div className="case-pager-next">
              {nextProject && (
                <Link href={`/projects/${nextProject.slug}`}>
                  <span>Next project</span>
                  <strong>{nextProject.title} →</strong>
                </Link>
              )}
            </div>
          </nav>
        </article>
      </main>

      <SiteFooter
        fullName={data.fullName}
        location={data.location}
        email={data.email}
      />
    </div>
  );
}
