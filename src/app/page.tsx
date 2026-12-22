import { Header } from "@/components/header";
import { HeroSection } from "@/components/hero-section";
import { SkillsSection } from "@/components/skills-section";
import { FormationSection } from "@/components/formation-section";
import { ExperienceSection } from "@/components/experience-section";
import { ProjectsSection } from "@/components/projects-section";
import { ContactSection } from "@/components/contact-section";
import { Footer } from "@/components/footer";
import { PersonJsonLd } from "@/components/person-json-ld";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-background text-foreground">
      <PersonJsonLd />

      {/* Top Header & Navigation */}
      <Header />

      {/* Main Content Sections Container */}
      <main id="main" className="relative z-10 mx-auto max-w-7xl px-6 md:px-16">
        <HeroSection />
        <ExperienceSection />
        <SkillsSection />
        <FormationSection />
        <ProjectsSection />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
