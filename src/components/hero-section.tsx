import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { hero, projects } from "@/data";

// El primer proyecto de la lista es el que se muestra en la portada.
const featured = projects[0];

export function HeroSection() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="grid items-center gap-10 pt-10 pb-16 md:pt-36 md:pb-24 lg:grid-cols-2 lg:gap-16"
    >
      <div>
        <p className="flex items-center gap-2 text-sm text-foreground">
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-emerald-400"
          />
          {hero.availability}
        </p>

        <h1 id="hero-title" className="mt-5 text-text-primary">
          <span className="block text-lg font-semibold">
            {hero.name}
            <span className="sr-only">: </span>
          </span>
          <span className="mt-2 block text-4xl leading-[1.1] font-bold tracking-tight text-balance md:text-5xl xl:text-6xl">
            {hero.headline}
          </span>
        </h1>

        <p className="mt-5 max-w-xl text-base leading-relaxed text-pretty md:text-lg">
          {hero.description}
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="#projects"
            className={buttonVariants({ className: "group" })}
          >
            {hero.buttonProjects}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            href="#contact"
            className={buttonVariants({ variant: "secondary" })}
          >
            {hero.buttonContact}
          </Link>
        </div>

        <p className="mt-8 max-w-xl text-sm leading-relaxed text-balance text-text-muted">
          {hero.experience}
        </p>
      </div>

      <a
        href={featured.demoUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group block overflow-hidden rounded-xl border border-border bg-surface transition-colors hover:border-primary/60 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
      >
        <div className="relative aspect-video bg-surface-raised">
          <Image
            src={featured.image}
            alt={featured.imageAlt}
            fill
            loading="eager"
            fetchPriority="high"
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-left-top"
          />
        </div>
        <div className="flex items-center justify-between gap-4 border-t border-border px-5 py-4">
          <span className="font-semibold text-text-primary">
            {featured.title}
          </span>
          <span className="flex shrink-0 items-center gap-2 text-sm font-medium text-primary">
            Ver demo
            <ExternalLink className="h-4 w-4" />
            <span className="sr-only">(abrir en nueva ventana)</span>
          </span>
        </div>
      </a>
    </section>
  );
}
