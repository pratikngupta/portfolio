import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import "@/app/sub.css";
import SubHeader, { SubFooter } from "@/components/SubHeader";
import { getPostBySlug, getAllPosts } from "@/lib/blog";

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

const stripLeadingH1 = (md: string) => md.replace(/^\s*#\s+[^\n]*\n+/, "");

export default async function BlogPost({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const tags = post.tags ?? [];

  return (
    <div className="sub">
      <SubHeader />
      <main className="sub-main sub-main--narrow">
        <Link href="/blog" className="sub-back">
          ← Notes
        </Link>
        <h1 className="sub-title">{post.title}</h1>
        <p className="sub-eyebrow">
          {post.date}
          {tags.length > 0 && ` · ${tags.join(" · ")}`}
        </p>
        {post.description && <p className="sub-lede">{post.description}</p>}
        <div className="prose">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {stripLeadingH1(post.content)}
          </ReactMarkdown>
        </div>
      </main>
      <SubFooter />
    </div>
  );
}
