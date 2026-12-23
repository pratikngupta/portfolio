import { getAllExperiences } from "@/lib/experience";
import DocSection from "@/components/DocSection";
import RegisterRow from "@/components/RegisterRow";

export default function ExperienceIndex() {
  const experiences = getAllExperiences();

  return (
    <DocSection title="FLIGHT RECORD" sheetRef={`${experiences.length} ENTRIES`}>
      <div>
        {experiences.map((e, i) => (
          <RegisterRow
            key={e.slug}
            n={String(i + 1).padStart(2, "0")}
            title={`${e.title} — ${e.company}`}
            meta={e.description}
            right={e.date}
            href={`/experience/${e.slug}`}
          />
        ))}
      </div>
    </DocSection>
  );
}