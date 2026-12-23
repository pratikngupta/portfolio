import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ArrowLeft } from "lucide-react";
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
    <article className="px-5 py-10 md:px-10 md:py-14">
      <Link
        href="/blog"
        className="group mb-8 inline-flex items-center gap-1.5 font-mono text-[11px] font-bold tracking-[0.12em] text-ink-2 hover:text-mark"
      >
        <ArrowLeft
          className="size-3.5 transition-transform group-hover:-translate-x-0.5"
          strokeWidth={2.5}
        />
        BACK TO NOTES
      </Link>

      <h1 className="text-[clamp(2rem,4.5vw,3.25rem)] font-black leading-[1.02] tracking-[-0.03em]">
        {post.title}
      </h1>
      <p className="mt-3 font-mono text-[12px] tracking-[0.12em] text-annotation">
        {post.date}
        {tags.length > 0 && <> · {tags.join(" · ").toUpperCase()}</>}
      </p>
      {post.description && (
        <p className="mt-5 max-w-[68ch] text-[17px] leading-relaxed text-ink-2">
          {post.description}
        </p>
      )}

      <div className="prose mt-10">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>
          {stripLeadingH1(post.content)}
        </ReactMarkdown>
      </div>
    </article>
  );
}