import {
  GraduationCap,
  Home,
  BriefcaseBusiness,
  Briefcase,
  Code,
  Mail,
} from "lucide-react";
import type {
  MenuItem,
  BioParagraph,
  Experience,
  Formation,
  Project,
  SkillGroup,
} from "../types/";

export const menuItems: MenuItem[] = [
  { id: 1, label: "Inicio", href: "#hero" },
  { id: 4, label: "Experiencia", href: "#experience" },
  { id: 3, label: "Skills", href: "#skills" },
  { id: 2, label: "Formación", href: "#formation" },
  { id: 5, label: "Proyectos", href: "#projects" },
];

export const hero = {
  title: "PORTFOLIO",
  name: "Alex Muñoz",
  job: "Desarrollador Full Stack especializado en WordPress, React y Next.js",
  buttonProjects: "VER PROYECTOS",
  buttonContact: "CONTACTO",
  availability: "// DISPONIBLE PARA NUEVOS PROYECTOS",
};

export const bioParagraphs: BioParagraph[] = [
  {
    paragraph:
      "¡Hola! Soy desarrollador web especializado en crear soluciones digitales funcionales, escalables y fáciles de mantener. Cuento con más de 15 años de experiencia profesional y más de seis años dedicados al desarrollo web.",
  },
  {
    paragraph:
      "Desarrollo temas y plugins de WordPress, aplicaciones con React y Next.js, API REST, pasarelas de pago e integraciones con CRM, siempre con un enfoque en el rendimiento y la experiencia de usuario.",
  },
];

export const sectionLabels = {
  experience: {
    title: "Experiencia",
    subtitle: "EXPERIENCIA PROFESIONAL",
  },
  skills: {
    title: "Skills",
    subtitle: "Tecnologías y herramientas",
  },
  formation: {
    title: "Formación",
    subtitle: "Formación académica",
  },
  projects: {
    title: "Proyectos destacados",
    subtitle: "Desarrollo de aplicaciones y soluciones",
    archiveLink: "Ver proyectos en GitHub",
    archiveUrl: "https://github.com/AlexMunozDevWeb/",
  },
};

export const headerLabels = {
  contactButton: "Contacto",
  nav: [
    { id: "hero", label: "Inicio", icon: Home },
    { id: "experience", label: "Experiencia", icon: BriefcaseBusiness },
    { id: "skills", label: "Skills", icon: Code },
    { id: "formation", label: "Formación", icon: GraduationCap },
    { id: "projects", label: "Proyectos", icon: Briefcase },
    { id: "contact", label: "Contacto", icon: Mail },
  ],
};

export const experiences: Experience[] = [
  {
    period: "Nov. 2022 — PRESENTE",
    role: "Full Stack Developer",
    company: "UNIVERSAE",
    description:
      "Mantenimiento y mejora de la plataforma educativa, implementación de nuevas funcionalidades, integraciones con herramientas de terceros, desarrollo de pasarelas de pagos a medida, optimización del rendimiento y seguridad, soporte técnico y resolución de incidencias.",
    tags: [
      "WordPress",
      "NEXT.JS",
      "JavaScript",
      "TypeScript",
      "PostgreSQL",
      "PHP",
      "MySQL",
      "API REST",
      "Git",
    ],
  },
  {
    period: "Sept. 2021 — Sept. 2022",
    role: "Full Stack Developer",
    company: "Ankaa Studio",
    description:
      "Desarrollo de temas a medida con WordPress y programación de CRM con CodeIgniter.",
    tags: [
      "WordPress",
      "CodeIgniter",
      "PHP",
      "JavaScript",
      "jQuery",
      "LESS",
      "Git",
    ],
  },
  {
    period: "Jun. 2021 — Sept. 2021",
    role: "Back-end Developer",
    company: "Makedit",
    description: "Desarrollo web con Laravel.",
    tags: ["Laravel", "PHP", "JavaScript", "jQuery", "SCSS", "Git"],
  },
  {
    period: "Abril 2013 — Junio 2013",
    role: "Becario Adm. de sistemas",
    company: "Hefame",
    description:
      "Montaje servidor SUSE y de la nube para el intercambio de datos dentro de la empresa. Solventar incidencias de usuarios por VPN",
    tags: ["Adm. Sistemas", "Ubuntu", "Active Directory"],
  },
];

export const formationData: Formation[] = [
  {
    period: "Septiembre 2011 — Junio 2013",
    title: "Grado Superior en Administración de Sistemas Informáticos y Redes",
    institution: "I.E.S. José Luis Castillo Puche",
    description: [
      "Programación web con HTML, CSS, PHP Y Java.",
      "Administración y gestión de bases de datos relacionales mediante SQL.",
      "Configuración y administración de servicios de red: DNS, FTP, correo electrónico y routing",
      "Instalación, configuración y mantenimiento de servidores Windows y Linux.",
      "Administración de sistemas operativos, gestión de usuarios, permisos y políticas de seguridad.",
      "Gestión de redes, virtualización y resolución de incidencias técnicas.",
      "Automatización de tareas básicas y administración de infraestructuras informáticas.",
    ],
    icon: GraduationCap,
    active: true,
  },
];

export const projects: Project[] = [
  {
    title: "Apex Padel Shop",
    description:
      "Tienda online de pádel con autenticación, carrito, PayPal, panel admin, PostgreSQL y arquitectura hexagonal/DDD.",
    image: "/apex_padel.webp",
    imageAlt: "Interfaz de la tienda online Apex Padel Shop",
    tags: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "PayPal",
    ],
    demoUrl: "https://next-shop-apex-padel.vercel.app/",
    repoUrl: "https://github.com/AlexMunozDevWeb/next-shop-apex-padel",
  },
  {
    title: "Shadcn Dashboard",
    description:
      "Panel de administración con registro e inicio de sesión, acceso con GitHub y Google, gráficos, tabla de datos, temas visuales y tests automatizados.",
    image: "/shadcn_dashboard.webp",
    imageAlt: "Panel principal de Shadcn Dashboard con métricas y gráficos",
    tags: [
      "Next.js 16",
      "TypeScript",
      "shadcn/ui",
      "Better Auth",
      "PostgreSQL",
      "Playwright",
    ],
    demoUrl: "https://shadcn-dashboard-plum-psi.vercel.app/",
    repoUrl: "https://github.com/AlexMunozDevWeb/shadcn-dashboard",
  },
  {
    title: "Weather App",
    description:
      "Dashboard del clima con OpenWeatherMap: pronóstico por horas y días, calidad del aire, mapa de precipitación, geolocalización y ciudades favoritas.",
    image: "/weather_app.png",
    imageAlt: "Dashboard de la aplicación del tiempo Weather App",
    tags: ["React 18", "TypeScript", "Vite", "Zustand", "Zod", "CSS Modules"],
    demoUrl: "https://weather-react-tscript.netlify.app/",
    repoUrl: "https://github.com/AlexMunozDevWeb/weather-api-react-typescript",
  },
  {
    title: "Guitar Shop",
    description:
      "Tienda online de guitarras con carrito, límites de cantidad, notificaciones, persistencia en localStorage y diseño responsive.",
    image: "/guitar_shop.png",
    imageAlt: "Catálogo de la tienda online Guitar Shop",
    tags: ["React 19", "JavaScript", "Vite", "Bootstrap 5", "Vitest"],
    demoUrl: "https://react-guitar.netlify.app/",
    repoUrl: "https://github.com/AlexMunozDevWeb/guitar-eCommerce-react",
  },
  {
    title: "Calculadora de propinas",
    description:
      "TPV para restaurantes: pedidos por mesa, propinas, descuentos, división de la cuenta, menú con búsqueda y filtros, y modo oscuro.",
    image: "/calculadora_de_propinas.png",
    imageAlt: "Interfaz de la calculadora de propinas para restaurantes",
    tags: ["React 18", "TypeScript", "Vite", "Tailwind CSS", "Vitest"],
    demoUrl: "https://calculadora-propinas-tailwind-react.netlify.app/",
    repoUrl:
      "https://github.com/AlexMunozDevWeb/calculadora-propinas-tailwind-react",
  },
  {
    title: "TODO list",
    description:
      "App de tareas con modo oscuro/claro, filtros por estado, persistencia localStorage y diseño responsive.",
    image: "/TODO_list.png",
    imageAlt: "Lista de tareas de la aplicación TODO list",
    tags: ["React 18", "JavaScript", "Vite", "styled-components"],
    demoUrl: "https://todo-task-app-io.netlify.app/",
    repoUrl: "https://github.com/AlexMunozDevWeb/todo-app-io",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "SCSS",
    ],
  },
  {
    title: "Backend y CMS",
    skills: ["WordPress", "PHP", "Laravel", "CodeIgniter", "API REST"],
  },
  { title: "Bases de datos", skills: ["MySQL", "PostgreSQL", "Prisma"] },
  {
    title: "Herramientas y testing",
    skills: ["Git", "Docker", "Vite", "Vitest", "Playwright", "GitHub Actions"],
  },
];

const linkedIn = {
  id: 2,
  label: "LinkedIn",
  href: "https://www.linkedin.com/in/alex-full-stack/",
  icon: "M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z",
};

export const contact = {
  title: "Contacto",
  description:
    "Si tienes una idea, una oportunidad de colaboración o simplemente quieres ponerte en contacto, estaré encantado de leerte. Envíame un mensaje y te responderé lo antes posible.",
  email: "designer.style.alex@gmail.com",
  linkedIn,
};

export const footerData = {
  copyright: "Copyright © 2026 Alex Muñoz",
  links: [
    {
      id: 1,
      label: "GitHub",
      href: "https://github.com/AlexMunozDevWeb/",
      icon: "M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z",
    },
    linkedIn,
  ],
  version: "v1.0.0",
};
