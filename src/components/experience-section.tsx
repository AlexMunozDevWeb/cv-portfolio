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
            <h2
              id="experience-title"
              className="text-3xl font-bold tracking-tight text-text-primary"
            >
              {sectionLabels.experience.title}
            </h2>
            <p className="mt-2 font-mono text-xs tracking-widest text-text-muted uppercase">
              {sectionLabels.experience.subtitle}
            </p>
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
                <div className="inline-flex items-center gap-1.5 text-lg font-bold text-text-primary transition-colors group-hover:text-primary focus:outline-none">
                  <span>
                    {exp.role} · {exp.company}
                  </span>
                </div>

                <p className="font-sans text-sm leading-relaxed text-on-surface-variant/80">
                  {exp.description}
                </p>

                {/* Badges */}
                <div className="flex flex-wrap gap-2 pt-3">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-outline-variant/30 bg-surface-container px-2.5 py-1 font-mono text-[10px] tracking-wider text-primary"
                    >
                      {tag}
                    </span>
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
