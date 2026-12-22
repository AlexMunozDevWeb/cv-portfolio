import { SectionHeader } from "@/components/section-header";
import { Tag } from "@/components/ui/tag";
import { sectionLabels, skillGroups } from "@/data";

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="border-t border-outline-variant/20 py-12 md:py-24"
    >
      <div className="flex flex-col gap-12 md:flex-row">
        <div className="md:w-1/3">
          <SectionHeader id="skills-title" {...sectionLabels.skills} />
        </div>

        <div className="animate-reveal grid gap-8 sm:grid-cols-2 md:w-2/3">
          {skillGroups.map((group) => (
            <div key={group.title}>
              <h3 className="text-lg font-bold text-text-primary">
                {group.title}
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li key={skill} className="flex">
                    <Tag>{skill}</Tag>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
