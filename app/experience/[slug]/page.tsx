import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import "@/app/sub.css";
import SubHeader, { SubFooter } from "@/components/SubHeader";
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
    <div className="sub">
      <SubHeader />
      <main className="sub-main sub-main--narrow">
        <Link href="/experience" className="sub-back">
          ← Experience & leadership
        </Link>
        <p className="sub-eyebrow">{exp.company}</p>
        <h1 className="sub-title">{exp.title}</h1>

        <dl className="sub-facts">
          <div>
            <dt>Dates</dt>
            <dd>{exp.date}</dd>
          </div>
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
          {link && (
            <div>
              <dt>Link</dt>
              <dd>
                <a href={link} target="_blank" rel="noopener noreferrer" className="sub-link">
                  Visit ↗
                </a>
              </dd>
            </div>
          )}
        </dl>

        <div className="prose">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {stripLeadingH1(exp.content)}
          </ReactMarkdown>
        </div>
      </main>
      <SubFooter />
    </div>
  );
}
