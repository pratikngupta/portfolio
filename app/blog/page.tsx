import { getAllPosts } from "@/lib/blog";
import DocSection from "@/components/DocSection";
import RegisterRow from "@/components/RegisterRow";

export default function BlogIndex() {
  const posts = getAllPosts();

  return (
    <DocSection title="Notes" sheetRef={`${posts.length} entries`}>
      <ul className="sub-rows">
        {posts.map((p, i) => (
          <li key={p.slug}>
            <RegisterRow
              n={String(i + 1).padStart(2, "0")}
              title={p.title}
              meta={p.description}
              right={p.date}
              href={`/blog/${p.slug}`}
            />
          </li>
        ))}
      </ul>
    </DocSection>
  );
}
