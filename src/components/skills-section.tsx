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
          <h2
            id="skills-title"
            className="text-3xl font-bold tracking-tight text-text-primary"
          >
            {sectionLabels.skills.title}
          </h2>
          <p className="mt-2 font-mono text-xs tracking-widest text-text-muted uppercase">
            {sectionLabels.skills.subtitle}
          </p>
        </div>

        <div className="animate-reveal grid gap-8 sm:grid-cols-2 md:w-2/3">
          {skillGroups.map((group) => (
            <div key={group.title}>
              <h3 className="text-lg font-bold text-text-primary">
                {group.title}
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded border border-outline-variant/30 bg-surface-container px-2.5 py-1 font-mono text-xs text-primary"
                  >
                    {skill}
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
