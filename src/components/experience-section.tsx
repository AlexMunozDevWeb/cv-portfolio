import { SectionHeader } from "@/components/section-header";
import { Tag } from "@/components/ui/tag";
import { experiences, sectionLabels } from "@/data";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="border-t border-outline-variant/20 py-12 md:py-24"
    >
      <div className="flex flex-col gap-12 md:flex-row">
        {/* Sticky Sidebar Header */}
        <div className="md:w-1/3">
          <div className="sticky top-28">
            <SectionHeader
              id="experience-title"
              {...sectionLabels.experience}
            />
          </div>
        </div>

        {/* Experience List */}
        <div className="space-y-6 md:w-2/3">
          {experiences.map((exp) => (
            <article
              key={exp.company}
              className="animate-reveal group -mx-6 flex flex-col gap-6 rounded-xl border border-transparent p-6 transition-[background-color,border-color] hover:border-surface-border hover:bg-surface-elevated md:flex-row"
            >
              {/* Date */}
              <div className="pt-1 font-mono text-xs tracking-wider text-text-muted md:w-1/4">
                {exp.period}
              </div>

              {/* Content */}
              <div className="space-y-2 md:w-3/4">
                <h3 className="text-lg font-bold text-text-primary transition-colors group-hover:text-primary">
                  {exp.role} · {exp.company}
                </h3>

                <p className="font-sans text-sm leading-relaxed text-on-surface-variant/80">
                  {exp.description}
                </p>

                {/* Badges */}
                <div className="flex flex-wrap gap-2 pt-3">
                  {exp.tags.map((tag) => (
                    <Tag key={tag}>{tag}</Tag>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
