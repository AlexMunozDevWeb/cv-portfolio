import Link from "next/link";
import { ArrowRight, Terminal } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { hero, bioParagraphs } from "@/data";

export function HeroSection() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="relative flex min-h-[85vh] flex-col items-start justify-center pt-12 pb-12 md:pt-28"
    >
      <div className="animate-fade-in-up space-y-6 md:grid md:grid-cols-2 md:space-y-0 md:gap-x-12 md:gap-y-6">
        {/* Left column: badge + title */}
        <div className="space-y-3 md:space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-outline-variant/30 bg-surface-container px-3 py-1.5 font-mono text-xs tracking-widest text-primary">
            <Terminal className="h-3.5 w-3.5" />
            <span>{hero.title}</span>
          </div>

          <div className="space-y-2">
            <h1
              id="hero-title"
              className="text-5xl leading-tight font-extrabold tracking-tight text-text-primary md:text-7xl"
            >
              {hero.name}
            </h1>
            <p className="text-xl font-bold tracking-tight text-on-surface-variant/90">
              {hero.job}
            </p>
          </div>
          {/* CTAs */}
          <div className="animate-fade-in-up flex flex-wrap gap-4 pt-6 animation-delay-200 md:col-span-2">
            <Link
              href="#projects"
              className={buttonVariants({ className: "group" })}
            >
              <span>{hero.buttonProjects}</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>

            <Link
              href="#contact"
              className={buttonVariants({ variant: "secondary" })}
            >
              <span>{hero.buttonContact}</span>
            </Link>
          </div>

          {/* Status badge */}
          <div className="flex items-center gap-4 pt-8 font-mono text-xs text-text-muted md:col-span-2">
            <span>{hero.availability}</span>
            <span className="h-2 w-2 animate-ping rounded-full bg-emerald-400" />
          </div>
        </div>

        {/* Right column: description */}
        <div>
          {bioParagraphs.map((text, i) => (
            <p
              key={i}
              className="mb-4 font-sans text-base leading-relaxed text-on-surface-variant/80 md:text-lg"
            >
              {text.paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
