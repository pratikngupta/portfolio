import { getAllProjects } from "@/lib/projects";
import DocSection from "@/components/DocSection";
import RegisterRow from "@/components/RegisterRow";

export default function ProjectsIndex() {
  const projects = getAllProjects();

  return (
    <DocSection title="SYSTEMS — REGISTER" sheetRef={`${projects.length} ENTRIES`}>
      <div>
        {projects.map((p, i) => (
          <RegisterRow
            key={p.slug}
            n={String(i + 1).padStart(2, "0")}
            title={p.title}
            meta={p.description}
            right={p.date}
            href={`/projects/${p.slug}`}
          />
        ))}
      </div>
    </DocSection>
  );
}