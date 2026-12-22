import Image from "next/image";
import Link from "next/link";

import { Card } from "@/components/ui/card";
import { projects } from "@/data";

import { ExternalLink, ChevronRight } from "lucide-react";
import { sectionLabels } from "@/data";

export function ProjectsSection() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="border-t border-outline-variant/20 py-12 md:py-24"
    >
      <div className="mb-12 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h2
            id="projects-title"
            className="text-3xl font-bold tracking-tight text-text-primary"
          >
            {sectionLabels.projects.title}
          </h2>
          <p className="mt-2 font-mono text-xs tracking-widest text-text-muted uppercase">
            {sectionLabels.projects.subtitle}
          </p>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {projects.map((project) => (
          <div key={project.title} className="animate-reveal">
            <Card className="group relative flex h-full flex-col overflow-hidden bg-surface-elevated hover:border-primary/50">
              {/* Image Preview Container */}
              <div className="relative aspect-video w-full overflow-hidden bg-surface-container-low">
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover opacity-80 grayscale transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-elevated via-transparent to-transparent opacity-90" />
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute top-4 right-4 rounded-full border border-outline-variant/30 bg-surface-container-high/80 p-2 text-primary opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 hover:bg-primary hover:text-white"
                  aria-label={`${project.title} (abrir en nueva ventana)`}
                >
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>

              {/* Card Details */}
              <div className="flex flex-grow flex-col justify-between p-8">
                <div>
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} (abrir en nueva ventana)`}
                    className="mb-3 flex items-center gap-2 text-2xl font-bold text-text-primary transition-colors hover:text-primary"
                  >
                    {project.title}
                    <ExternalLink className="h-4 w-4 shrink-0 opacity-0 transition-opacity group-hover:opacity-100" />
                  </a>
                  <p className="mb-6 font-sans text-sm leading-relaxed text-on-surface-variant/80">
                    {project.description}
                  </p>
                </div>

                <div>
                  {/* Tags */}
                  <div className="mb-6 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-outline-variant/30 bg-surface-container px-2.5 py-0.5 font-mono text-[11px] text-primary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          </div>
        ))}
      </div>

      {/* View Archive Link */}
      <div className="mt-12 text-center">
        <Link
          href={sectionLabels.projects.archiveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2 rounded font-mono text-sm text-primary hover:underline focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:outline-none"
        >
          <span>{sectionLabels.projects.archiveLink}</span>
          <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </section>
  );
}
