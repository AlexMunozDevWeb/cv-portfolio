import { SectionHeader } from "@/components/section-header";
import { TimelineItem } from "@/components/timeline-item";
import { experiences, sectionLabels } from "@/data";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="grid gap-10 border-t border-border py-16 md:grid-cols-3 md:gap-12 md:py-24"
    >
      <div>
        <div className="md:sticky md:top-28">
          <SectionHeader id="experience-title" {...sectionLabels.experience} />
        </div>
      </div>

      <ol className="md:col-span-2">
        {experiences.map(({ role, company, ...experience }) => (
          <TimelineItem
            key={company}
            title={role}
            place={company}
            {...experience}
          />
        ))}
      </ol>
    </section>
  );
}
