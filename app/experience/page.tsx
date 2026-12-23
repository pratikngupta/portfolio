import { getAllExperiences } from "@/lib/experience";
import DocSection from "@/components/DocSection";
import RegisterRow from "@/components/RegisterRow";

export default function ExperienceIndex() {
  const experiences = getAllExperiences();

  return (
    <DocSection title="Experience & leadership" sheetRef={`${experiences.length} entries`}>
      <ul className="sub-rows">
        {experiences.map((e, i) => (
          <li key={e.slug}>
            <RegisterRow
              n={String(i + 1).padStart(2, "0")}
              title={`${e.title} — ${e.company}`}
              meta={e.description}
              right={e.date}
              href={`/experience/${e.slug}`}
            />
          </li>
        ))}
      </ul>
    </DocSection>
  );
}
