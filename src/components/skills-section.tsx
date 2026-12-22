import { SectionHeader } from "@/components/section-header";
import { sectionLabels, skillGroups } from "@/data";

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="grid gap-10 border-t border-border py-16 md:grid-cols-3 md:gap-12 md:py-24"
    >
      <div>
        <SectionHeader id="skills-title" {...sectionLabels.skills} />
      </div>

      <dl className="animate-reveal md:col-span-2">
        {skillGroups.map((group) => (
          <div
            key={group.title}
            className="grid gap-1 border-t border-border py-5 first:border-t-0 first:pt-0 last:pb-0 lg:grid-cols-[11rem_1fr] lg:gap-8"
          >
            <dt className="text-text-muted">{group.title}</dt>
            <dd className="font-medium text-text-primary">
              {group.skills.join(", ")}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
