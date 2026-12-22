// NEXT_PUBLIC_SITE_URL permite usar otra URL (por ejemplo, otro dominio).
// Se usa || para que una variable vacía también recurra a la URL de producción.
export const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL || "https://alex-cv-portfolio.netlify.app"
);
