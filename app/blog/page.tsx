import { getAllPosts } from "@/lib/blog";
import DocSection from "@/components/DocSection";
import RegisterRow from "@/components/RegisterRow";

export default function BlogIndex() {
  const posts = getAllPosts();

  return (
    <DocSection title="NOTES" sheetRef={`${posts.length} ENTRIES`}>
      <div>
        {posts.map((p, i) => (
          <RegisterRow
            key={p.slug}
            n={String(i + 1).padStart(2, "0")}
            title={p.title}
            meta={p.description}
            right={p.date}
            href={`/blog/${p.slug}`}
          />
        ))}
      </div>
    </DocSection>
  );
}