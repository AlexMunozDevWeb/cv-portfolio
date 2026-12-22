import { siteUrl } from "@/config/site";
import { footerData, hero, skillGroups } from "@/data";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: hero.name,
  jobTitle: "Desarrollador Full Stack",
  description: hero.job,
  url: siteUrl.toString(),
  sameAs: footerData.links.map((link) => link.href),
  knowsAbout: skillGroups.flatMap((group) => group.skills),
};

export function PersonJsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        // Escapar "<" evita que un texto pueda cerrar la etiqueta script.
        __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
      }}
    />
  );
}
