# Documentación técnica — cv-portfolio

## Índice

1. [Arquitectura](#1-arquitectura)
2. [Routing](#2-routing)
3. [Componentes](#3-componentes)
4. [Flujo de datos](#4-flujo-de-datos)
5. [Estilos y theming](#5-estilos-y-theming)
6. [Tipos](#6-tipos)
7. [Utilidades](#7-utilidades)
8. [Herramientas y config](#8-herramientas-y-config)
9. [Accesibilidad](#9-accesibilidad)
10. [Build y despliegue](#10-build-y-despliegue)

---

## 1. Arquitectura

Aplicación estática construida con Next.js 16 App Router. El contenido permanece en Server Components y solo el header usa `"use client"` para el estado de navegación y los efectos del navegador.

```
src/
├── app/               # Punto de entrada (layout, page, estilos globales)
├── components/        # Componentes de presentación del portfolio
│   └── ui/           # Primitivas UI reutilizables
├── config/            # Configuración de fuentes Google Fonts
├── data/              # Capa de datos estáticos (contenido del portfolio)
├── lib/               # Utilidades y hooks personalizados
└── types/             # Definiciones de tipos compartidos
```

### Principios

- **Data-driven**: todo el contenido textual está centralizado en `src/data/content.ts`. Los componentes solo renderizan.
- **Composición desde page.tsx**: `page.tsx` actúa como orquestador, importando y ordenando las secciones.
- **Sin estado global**: el estado se limita al hook `useScrollSpy` (header). No se necesita Zustand, Redux ni Context.

---

## 2. Routing

| Ruta                    | Archivo                       | Descripción                  |
| ----------------------- | ----------------------------- | ---------------------------- |
| `/`                     | `src/app/page.tsx`            | Página única del portfolio   |
| `/_not-found`           | `src/app/not-found.tsx`       | Página 404                   |
| `/opengraph-image`      | `src/app/opengraph-image.tsx` | Imagen para redes (1200×630) |
| `/manifest.webmanifest` | `src/app/manifest.ts`         | Manifest con los iconos      |

### Hash navigation

La navegación interna usa fragmentos (`#hero`, `#experience`, `#formation`, `#projects`, `#contact`). Cada sección expone un `id` que el header y los CTAs referencian.

El scroll suave se define en CSS condicionalmente con `prefers-reduced-motion`:

```css
@media (prefers-reduced-motion: no-preference) {
  html {
    scroll-behavior: smooth;
  }
}
```

### Layout raíz

`src/app/layout.tsx` define:

- Idioma: `es`
- Color scheme: `dark`
- Meta tags: title, description, keywords, OpenGraph
- Fuentes: Inter (sans-serif) y JetBrains Mono (monoespaciada)
- Skip link de accesibilidad

---

## 3. Componentes

### Árbol de componentes

```
RootLayout
└── SkipLink
└── Home (page)
    ├── Header
    │   ├── DesktopNav (nav)
    │   │   ├── Link (nombre, lleva al inicio)
    │   │   ├── Link × 4 (secciones)
    │   │   └── Link con `buttonVariants` (Contacto)
    │   └── MobileNav (nav)
    │       └── Link × 4 (navItems con `mobile`)
    ├── HeroSection
    │   ├── Disponibilidad, h1 (nombre + titular) y descripción
    │   ├── CTA Links (proyectos, contacto)
    │   └── Captura del primer proyecto (enlaza a la demo)
    ├── ProjectsSection
    │   ├── FeaturedProject × n (proyectos con `featured`)
    │   └── CompactProject × n
    ├── ExperienceSection
    │   └── TimelineItem × n
    ├── SkillsSection
    │   └── Grupo × n (lista de definiciones)
    ├── FormationSection
    │   └── TimelineItem × n
    ├── ContactSection
    │   ├── Email y enlace `mailto`
    │   ├── CopyEmailButton (client)
    │   └── LinkedInLink
    └── Footer
        ├── Copyright
        └── SocialLinks (SVG inline)
```

### UI primitives (`src/components/ui/`)

#### Button

Componente construido con **CVA** (class-variance-authority). Sigue el patrón:

```tsx
<Button variant="primary" size="md">
  Label
</Button>
```

| Prop      | Type | Default     | Values                                                 |
| --------- | ---- | ----------- | ------------------------------------------------------ |
| `variant` | enum | `"primary"` | `primary`, `secondary`, `outline`, `ghost`, `tertiary` |
| `size`    | enum | `"default"` | `default`, `sm`, `md`, `lg`, `icon`                    |

El elemento renderizado es un `<button>` nativo con `forwardRef` para composición.

#### Card

Componente contenedor `<div>` con estilos predefinidos de borde, fondo y hover. Acepta `className` para extensiones vía `cn()`.

#### Tag

Etiqueta `<span>` para tecnologías. Se usa en los proyectos destacados y en el puesto actual.

### SectionHeader (`src/components/section-header.tsx`)

Título `h2` y subtítulo opcional de cada sección. Su `id` enlaza con el `aria-labelledby` de la sección.

### Section components

Cada sección del portfolio sigue la misma convención:

- Archivo: `kebab-case-section.tsx`
- Export: `PascalCaseSection`
- Server Components por defecto; las animaciones de entrada se implementan con CSS.

| Componente          | Sección              | Animación                          |
| ------------------- | -------------------- | ---------------------------------- |
| `HeroSection`       | Portada              | Sin animación (carga inmediata)    |
| `ExperienceSection` | Experiencia laboral  | `fade-in-up` al entrar en pantalla |
| `SkillsSection`     | Tecnologías          | `fade-in-up` al entrar en pantalla |
| `FormationSection`  | Formación académica  | `fade-in-up` al entrar en pantalla |
| `ProjectsSection`   | Proyectos destacados | `fade-in-up` al entrar en pantalla |
| `ContactSection`    | Contacto             | `fade-in-up` al entrar en pantalla |
| `Header`            | Navegación fija      | Transiciones CSS                   |
| `Footer`            | Pie de página        | Sin animación                      |

---

## 4. Flujo de datos

### Capa de datos estáticos

```
src/data/content.ts  ────────► src/data/index.ts (barrel) ────────► Componentes
```

`content.ts` exporta objetos y arrays tipados con todo el contenido del portfolio. Las secciones importan solo lo que necesitan:

```tsx
import { hero, projects } from "@/data"; // HeroSection
import { experiences, sectionLabels } from "@/data"; // ExperienceSection
```

### Hook useScrollSpy

```tsx
const { activeSection, scrolled } = useScrollSpy(sectionIds, options?);
```

- **sectionIds**: string[] — IDs de las secciones a trackear
- **options.offset**: number (default 200) — px desde el top para considerar una sección activa
- **options.scrollThreshold**: number (default 20) — px scrolleados para marcar `scrolled: true`

Uso en `Header`:

```tsx
const sectionIds = navItems.map((item) => item.id);
const { activeSection, scrolled } = useScrollSpy(sectionIds);
```

---

## 5. Estilos y theming

### Tailwind CSS 4

Configuración vía PostCSS (`postcss.config.mjs`) con el plugin `@tailwindcss/postcss`. El archivo `globals.css` importa Tailwind y define:

#### Tema CSS custom properties

```css
@theme inline {
  --color-background: var(--background);
  --color-primary: var(--primary);
  --color-surface: var(--surface);
  /* ... */
}
```

#### Paleta de colores

| Variable           | Hex       | Uso                                               |
| ------------------ | --------- | ------------------------------------------------- |
| `--background`     | `#0b0d12` | Fondo principal                                   |
| `--surface`        | `#12151c` | Tarjetas y paneles                                |
| `--surface-raised` | `#1a1e27` | Etiquetas y fondos de imagen                      |
| `--border`         | `#282e3a` | Bordes y separadores                              |
| `--text-primary`   | `#f3f5f8` | Títulos                                           |
| `--foreground`     | `#b8c0cc` | Texto general                                     |
| `--text-muted`     | `#8d96a5` | Fechas y datos secundarios                        |
| `--primary`        | `#4cd7f6` | Acento: solo elementos pulsables y sección activa |
| `--primary-hover`  | `#86e5fa` | Acento al pasar el ratón                          |
| `--on-primary`     | `#06252c` | Texto sobre el acento                             |

#### Scroll personalizado

Scrollbar delgada con los colores del tema.

#### Custom utilities

- `.animate-reveal`: entrada al aparecer en pantalla, solo con CSS

### Fuentes

Configuradas en `src/config/fonts.ts` vía `next/font/google`:

| Font           | Variable CSS            | Uso                               |
| -------------- | ----------------------- | --------------------------------- |
| Inter          | `--font-inter`          | Body (clase `font-sans`)          |
| JetBrains Mono | `--font-jetbrains-mono` | Código/badges (clase `font-mono`) |

---

## 6. Tipos

Definidos en `src/types/index.ts`:

```typescript
NavItem; // { id, label, icon, mobile? }
Experience; // { period, role, company, description, tags, current? }
Formation; // { period, title, institution, description }
Project; // { title, description, image, imageAlt, tags, demoUrl, repoUrl, featured? }
SkillGroup; // { title, skills }
```

Los tipos se importan desde `@/types` y los datos desde `@/data`.

---

## 7. Utilidades

### `cn()` — `src/lib/utils.ts`

Combina clases condicionales con `clsx` y las fusiona eliminando conflictos de Tailwind con `tailwind-merge`:

```tsx
cn("px-4 py-2", isActive && "bg-primary", className);
```

### `useScrollSpy()` — `src/lib/hooks/use-scroll-spy.ts`

Custom hook que detecta qué sección está en viewport y si el usuario ha scrolleado (para efectos de sticky header).

---

## 8. Herramientas y config

### Git hooks (Husky + lint-staged)

- **Pre-commit**: ejecuta ESLint --fix + Prettier --write sobre los archivos staged.
- Config en `package.json` bajo `lint-staged`.

### Commits (Commitizen)

```bash
pnpm commit
```

Lanza Commitizen con adapter `cz-conventional-changelog` para generar mensajes conventional commit.

### ESLint + Prettier

- ESLint 9 con `eslint-config-next`
- Prettier con `prettier-plugin-tailwindcss`
- Reglas: comillas dobles, punto y coma, trailing comma es5

### Pruebas E2E (Playwright + axe)

```bash
pnpm build
pnpm test:e2e
```

Las pruebas de `e2e/` se ejecutan contra el build de producción en el puerto 3100, en escritorio y móvil. Usan el Chrome instalado, así que no hace falta descargar navegadores.

### Integración continua

`.github/workflows/ci.yml` ejecuta formato, lint, tipos, build y pruebas en cada push a `main` y en cada pull request. Dependabot (`.github/dependabot.yml`) propone actualizaciones cada semana.

### opencode

Configuración en `opencode.json` con skills personalizadas en `.opencode/skills/`.

---

## 9. Accesibilidad

### WCAG implementado

| Criterio                                           | Estado |
| -------------------------------------------------- | ------ |
| `lang="es"` en `<html>`                            | ✅     |
| Jerarquía de headings (h1 → h2 → h3)               | ✅     |
| Skip link al contenido principal                   | ✅     |
| `aria-current` en navegación activa                | ✅     |
| `aria-label` en navs y enlaces externos            | ✅     |
| `aria-hidden` en iconos decorativos                | ✅     |
| Focus visible rings en todos los interactivos      | ✅     |
| `prefers-reduced-motion` para scroll y animaciones | ✅     |
| Imágenes con `alt` descriptivo                     | ✅     |
| Enlaces externos indican "abrir en nueva ventana"  | ✅     |
| Contraste de texto AA (mínimo 4,5:1)               | ✅     |

### Pendientes / mejoras futuras

- Las animaciones CSS respetan `prefers-reduced-motion` globalmente.
- Las secciones usan `aria-labelledby` y títulos asociados.

---

## 10. Build y despliegue

### Compilación

```bash
pnpm build
```

Next.js genera **páginas estáticas** (SSG) en la carpeta `.next/`. `next start` o el hosting (Netlify) las sirve, optimiza las imágenes y aplica las cabeceras de seguridad de `next.config.ts`.

### Despliegue estático

Para exportación 100% estática (opcional), configura `output: "export"` en `next.config.ts` y ejecuta:

```bash
next build
```

Genera una carpeta `out/` con HTML, CSS y JS listos para cualquier hosting estático. En ese modo Next.js no aplica las cabeceras de seguridad ni optimiza imágenes: habría que configurar las cabeceras en el hosting y usar `images.unoptimized`.

### Variables de entorno

`NEXT_PUBLIC_SITE_URL` es opcional: `src/config/site.ts` usa la URL de producción por defecto. Defínela solo si cambia el dominio. `.env.template` documenta las variables disponibles.

---

_Última actualización: Diciembre 2026_
