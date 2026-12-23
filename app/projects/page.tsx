import { getAllProjects } from "@/lib/projects";
import DocSection from "@/components/DocSection";
import RegisterRow from "@/components/RegisterRow";

export default function ProjectsIndex() {
  const projects = getAllProjects();

  return (
    <DocSection title="Projects" sheetRef={`${projects.length} projects`}>
      <ul className="sub-rows">
        {projects.map((p, i) => (
          <li key={p.slug}>
            <RegisterRow
              n={String(i + 1).padStart(2, "0")}
              title={p.title}
              meta={p.description}
              right={p.date}
              href={`/projects/${p.slug}`}
            />
          </li>
        ))}
      </ul>
    </DocSection>
  );
}
