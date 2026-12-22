import Image from "next/image";
import Link from "next/link";

import { SectionHeader } from "@/components/section-header";
import { Card } from "@/components/ui/card";
import { Tag } from "@/components/ui/tag";
import { projects, sectionLabels } from "@/data";

import { ExternalLink, ChevronRight, Code } from "lucide-react";

export function ProjectsSection() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="border-t border-border py-16 md:py-24"
    >
      <div className="mb-12 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
        <div>
          <SectionHeader
            id="projects-title"
            title={sectionLabels.projects.title}
            subtitle={sectionLabels.projects.subtitle}
          />
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {projects.map((project) => (
          <div key={project.title} className="animate-reveal">
            <Card className="group relative flex h-full flex-col overflow-hidden hover:border-primary/60">
              {/* Image Preview Container */}
              <div className="relative aspect-video w-full overflow-hidden bg-surface-raised">
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-left-top"
                />
              </div>

              {/* Card Details */}
              <div className="flex flex-grow flex-col justify-between p-6 md:p-8">
                <div>
                  <h3 className="mb-3 text-xl font-semibold text-text-primary">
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
                  <p className="mb-6 text-base leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div>
                  {/* Tags */}
                  <div className="mb-6 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Tag key={tag}>{tag}</Tag>
                    ))}
                  </div>
                  {/* relative z-10 lo deja por encima del enlace de la tarjeta */}
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative z-10 inline-flex items-center gap-2 rounded py-1 text-sm font-medium text-primary hover:underline focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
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
          className="group inline-flex items-center gap-2 rounded text-sm font-medium text-primary hover:underline focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:outline-none"
        >
          <span>{sectionLabels.projects.archiveLink}</span>
          <span className="sr-only">(abrir en nueva ventana)</span>
          <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </section>
  );
}
