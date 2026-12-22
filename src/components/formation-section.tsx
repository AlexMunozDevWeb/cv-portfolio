import { SectionHeader } from "@/components/section-header";
import { formationData, sectionLabels } from "@/data";

export function FormationSection() {
  return (
    <section
      id="formation"
      aria-labelledby="formation-title"
      className="border-t border-border py-16 md:py-24"
    >
      <div className="flex flex-col gap-12 md:flex-row">
        {/* Sticky Header Column */}
        <div className="md:w-1/3">
          <div className="sticky top-28">
            <SectionHeader id="formation-title" {...sectionLabels.formation} />
          </div>
        </div>

        {/* Timeline Items */}
        <div className="space-y-12 md:w-2/3">
          {formationData.map((item) => {
            const IconComp = item.icon;
            return (
              <article
                key={item.title}
                className="animate-reveal relative border-l border-border pl-8"
              >
                {/* Node marker */}
                <div
                  className={`absolute top-1 -left-[5px] h-2.5 w-2.5 rounded-full ${
                    item.active ? "bg-text-primary" : "bg-border"
                  }`}
                />

                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs text-text-muted">
                    {item.period}
                  </span>
                  <IconComp className="h-4 w-4 text-text-muted" />
                </div>

                <h3 className="mt-1 text-lg font-semibold text-text-primary">
                  {item.title}
                </h3>

                <p className="mt-1 text-base">{item.institution}</p>

                <ul className="mt-3 space-y-1.5">
                  {item.description.map((line) => (
                    <li
                      key={line}
                      className="flex items-start gap-2 text-base text-text-muted"
                    >
                      <span className="shrink-0" aria-hidden="true">
                        –
                      </span>
                      {line}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
