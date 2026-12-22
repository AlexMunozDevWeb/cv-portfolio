import Link from "next/link";
import { ArrowRight, Terminal } from "lucide-react";
import { hero, bioParagraphs } from "@/data/";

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
            <h2 className="text-xl font-bold tracking-tight text-on-surface-variant/90 md:text-xl">
              {hero.job}
            </h2>
          </div>
          {/* CTAs */}
          <div className="animate-fade-in-up flex flex-wrap gap-4 pt-6 animation-delay-200 md:col-span-2">
            <Link
              href="#projects"
              className="group inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-primary to-primary-container px-6 py-3 font-mono text-sm font-bold text-on-primary transition-[opacity,box-shadow,transform] hover:opacity-95 hover:shadow-[0_0_20px_rgba(76,215,246,0.35)] focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:outline-none active:scale-[0.98]"
            >
              <span>{hero.buttonProjects}</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>

            <Link
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-primary px-6 py-3 font-mono text-sm font-medium text-primary transition-all hover:bg-primary/10 hover:shadow-[0_0_15px_rgba(76,215,246,0.15)] focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:outline-none active:scale-[0.98]"
            >
              <span>{hero.buttonContact}</span>
            </Link>
          </div>

          {/* Status badge */}
          <div className="flex items-center gap-4 pt-8 font-mono text-xs text-text-muted opacity-60 md:col-span-2">
            <span>{hero.availability}</span>
            <span className="h-2 w-2 animate-ping rounded-full bg-emerald-400" />
          </div>
        </div>

        {/* Right column: description */}
        <div className="description">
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
