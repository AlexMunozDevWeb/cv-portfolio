import { SectionHeader } from "@/components/section-header";
import { TimelineItem } from "@/components/timeline-item";
import { formationData, sectionLabels } from "@/data";

export function FormationSection() {
  return (
    <section
      id="formation"
      aria-labelledby="formation-title"
      className="grid gap-10 border-t border-border py-16 md:grid-cols-3 md:gap-12 md:py-24"
    >
      <SectionHeader id="formation-title" {...sectionLabels.formation} />

      <ol className="md:col-span-2">
        {formationData.map(({ institution, ...formation }) => (
          <TimelineItem
            key={formation.title}
            place={institution}
            {...formation}
          />
        ))}
      </ol>
    </section>
  );
}
