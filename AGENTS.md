## cv-portfolio

Portfolio personal de Alex Muñoz — sitio web estático con secciones de hero, experiencia, skills, formación, proyectos y contacto. Diseño dark-mode con estética tech/futurista.

## Stack

- Lenguaje: TypeScript estricto (`strict: true`)
- Framework: Next.js 16 (App Router) + React 19
- CSS: Tailwind CSS 4 (vía PostCSS)
- Animaciones: CSS (sin librerías)
- Iconos: lucide-react
- Utilidades UI: class-variance-authority (CVA), clsx, tailwind-merge
- Git hooks: Husky + lint-staged
- Commits: Commitizen (conventional changelog)
- Pruebas: Playwright + axe (E2E y accesibilidad)

## Comandos

- `pnpm dev` — arranca el servidor en local
- `pnpm build` — compila para producción
- `pnpm start` — arranca el servidor de producción
- `pnpm lint` — revisa el estilo con ESLint
- `pnpm typecheck` — comprueba los tipos de TypeScript
- `pnpm format` — formatea todo el proyecto con Prettier
- `pnpm format:check` — comprueba el formato sin modificar archivos
- `pnpm test:e2e` — pruebas E2E contra el build de producción (ejecuta antes `pnpm build`)
- `pnpm commit` — crea un commit interactivo (Commitizen)

## Estructura del proyecto

- `src/app/` — Router pages de Next.js (App Router). Contiene layout, página, 404, estilos globales y metadatos (sitemap, robots, manifest, iconos, imagen social)
- `src/components/` — Componentes React de secciones del portfolio (hero, projects, skills, etc.)
- `src/components/ui/` — Componentes UI reutilizables con CVA (button, card, tag)
- `src/lib/` — Utilidades (`cn()` para combinar clases de Tailwind) y hooks
- `src/data/` — Datos estáticos del portfolio
- `src/config/` — Fuentes y URL del sitio
- `src/types/` — Tipos TypeScript compartidos
- `public/` — Archivos estáticos (imágenes, iconos)
- `e2e/` — Pruebas de Playwright
- `.github/` — CI y Dependabot
- `.husky/` — Git hooks (pre-commit ejecuta lint-staged)

## Convenciones

- PascalCase para componentes y kebab-case para sus archivos: `HeroSection` en `hero-section.tsx`
- camelCase para funciones y variables: `buttonVariants`, `navItems`
- Uso de `cn()` de `@/lib/utils` para combinar clases de Tailwind condicionalmente
- Componentes UI siguen el patrón CVA con `variants` y `defaultVariants`
- Path alias `@/*` mapeado a `src/`
- Fuentes: Inter (textos y títulos), JetBrains Mono (código y etiquetas)
- Tema dark por defecto (clase `dark` en `<html>`)
- Prettier: comillas dobles, punto y coma, trailing comma es5

## No hagas

- No instalar dependencias nuevas sin avisar y obtener OK
- No usar `any` en TypeScript sin justificación explícita
- No subir archivos `.env` al repositorio (solo `.env.template`)
- No modificar `next.config.ts` sin revisar las imágenes remotePatterns
- No eliminar componentes de `components/ui/` sin confirmar

## Flujo de trabajo

- Antes de una tarea no trivial, propón un plan y espera mi OK.
- Una tarea a la vez; al terminar, dime qué cambiaste para que lo revise.
- Si no estás seguro al 80%, pregunta. No inventes.
- No hagas ningún commit sin mi autorización.
- Los commits se hacen con Commitizen (`pnpm commit`) para mantener conventional commits.
- lint-staged ejecuta ESLint + Prettier automáticamente en pre-commit.

## Documentación

- Next.js App Router: https://nextjs.org/docs/app
- Tailwind CSS 4: https://tailwindcss.com/docs
- Playwright: https://playwright.dev/docs/intro
