import Image from "next/image";
import { ChevronRight, Code, ExternalLink } from "lucide-react";

import { SectionHeader } from "@/components/section-header";
import { Card } from "@/components/ui/card";
import { Tag } from "@/components/ui/tag";
import { projects, sectionLabels } from "@/data";
import type { Project } from "@/types";

const featuredProjects = projects.filter((project) => project.featured);
const otherProjects = projects.filter((project) => !project.featured);

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap gap-x-5 text-sm font-medium">
      {/* after:inset-0 hace que toda la tarjeta lleve a la demo */}
      <a
        href={project.demoUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 py-2 text-primary after:absolute after:inset-0 after:rounded-xl hover:underline focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-primary focus-visible:after:ring-inset"
      >
        <ExternalLink className="h-4 w-4" />
        Ver demo
        <span className="sr-only">
          de {project.title} (abrir en nueva ventana)
        </span>
      </a>
      {/* relative z-10 lo deja por encima del enlace de la tarjeta */}
      <a
        href={project.repoUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="relative z-10 inline-flex items-center gap-2 rounded py-2 text-text-primary hover:text-primary hover:underline focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
      >
        <Code className="h-4 w-4" />
        Ver código
        <span className="sr-only">
          de {project.title} (abrir en nueva ventana)
        </span>
      </a>
    </div>
  );
}

function FeaturedProject({ project }: { project: Project }) {
  return (
    <Card className="animate-reveal relative grid overflow-hidden hover:border-primary/60 lg:grid-cols-5">
      <div className="relative aspect-video bg-surface-raised lg:col-span-3 lg:aspect-auto lg:min-h-96">
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes="(max-width: 1024px) 100vw, 60vw"
          className="object-cover object-left-top"
        />
      </div>
      <div className="flex flex-col justify-center p-6 lg:col-span-2 lg:p-10">
        <h3 className="text-2xl font-semibold tracking-tight text-text-primary">
          {project.title}
        </h3>
        <p className="mt-3 text-base leading-relaxed">{project.description}</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li key={tag} className="flex">
              <Tag>{tag}</Tag>
            </li>
          ))}
        </ul>
        <div className="mt-5">
          <ProjectLinks project={project} />
        </div>
      </div>
    </Card>
  );
}

function CompactProject({ project }: { project: Project }) {
  return (
    <Card className="animate-reveal relative flex flex-col overflow-hidden p-4 hover:border-primary/60 sm:p-0">
      {/* En móvil, miniatura junto al título; desde sm, captura completa encima */}
      <div className="flex items-center gap-4 sm:flex-col sm:items-stretch">
        <div className="relative aspect-4/3 w-24 shrink-0 overflow-hidden rounded-md bg-surface-raised sm:aspect-video sm:w-full sm:rounded-none">
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            sizes="(max-width: 640px) 128px, (max-width: 1280px) 50vw, 25vw"
            className="object-cover object-left-top"
          />
        </div>
        <div className="sm:px-5">
          <h3 className="text-lg leading-snug font-semibold text-text-primary">
            {project.title}
          </h3>
          <p className="mt-1 font-mono text-xs leading-relaxed text-text-muted">
            {project.tags.join(" · ")}
          </p>
        </div>
      </div>
      <div className="mt-3 flex grow flex-col sm:px-5 sm:pb-4">
        <p className="mb-2 text-sm leading-relaxed">{project.description}</p>
        <div className="mt-auto">
          <ProjectLinks project={project} />
        </div>
      </div>
    </Card>
  );
}

export function ProjectsSection() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="border-t border-border py-16 md:py-24"
    >
      <SectionHeader
        id="projects-title"
        title={sectionLabels.projects.title}
        subtitle={sectionLabels.projects.subtitle}
      />

      <div className="mt-10 grid gap-6">
        {featuredProjects.map((project) => (
          <FeaturedProject key={project.title} project={project} />
        ))}
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 sm:gap-6 xl:grid-cols-4">
        {otherProjects.map((project) => (
          <CompactProject key={project.title} project={project} />
        ))}
      </div>

      <a
        href={sectionLabels.projects.archiveUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group mt-8 inline-flex items-center gap-2 rounded py-2 text-sm font-medium text-primary hover:underline focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
      >
        {sectionLabels.projects.archiveLink}
        <span className="sr-only">(abrir en nueva ventana)</span>
        <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </a>
    </section>
  );
}
