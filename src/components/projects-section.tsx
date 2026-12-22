import Image from "next/image";
import Link from "next/link";

import { Card } from "@/components/ui/card";
import { projects } from "@/data";

import { ExternalLink, ChevronRight, Code } from "lucide-react";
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
                  className="object-cover object-left-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-elevated via-transparent to-transparent opacity-60" />
              </div>

              {/* Card Details */}
              <div className="flex flex-grow flex-col justify-between p-8">
                <div>
                  <h3 className="mb-3 text-2xl font-bold text-text-primary">
                    {/* after:inset-0 hace que toda la tarjeta sea clicable */}
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 transition-colors group-hover:text-primary after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-primary focus-visible:after:ring-inset"
                    >
                      {project.title}
                      <span className="sr-only">(abrir en nueva ventana)</span>
                      <ExternalLink className="h-4 w-4 shrink-0" />
                    </a>
                  </h3>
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
                  {/* relative z-10 lo deja por encima del enlace de la tarjeta */}
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative z-10 inline-flex items-center gap-2 rounded py-1 font-mono text-sm text-primary hover:underline focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                  >
                    <Code className="h-4 w-4" />
                    Ver código
                    <span className="sr-only">
                      de {project.title} (abrir en nueva ventana)
                    </span>
                  </a>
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
          <span className="sr-only">(abrir en nueva ventana)</span>
          <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </section>
  );
}
