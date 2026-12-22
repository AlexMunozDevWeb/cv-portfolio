import type { LucideIcon } from "lucide-react";

export type NavItem = {
  id: string;
  label: string;
  icon: LucideIcon;
  /** Aparece también en el menú inferior de móvil */
  mobile?: boolean;
};

export type Experience = {
  period: string;
  role: string;
  company: string;
  description: string;
  tags: string[];
  /** Puesto actual: se muestra destacado */
  current?: boolean;
};

export type Formation = {
  period: string;
  title: string;
  institution: string;
  description: string;
};

export type Project = {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  tags: string[];
  demoUrl: string;
  repoUrl: string;
  /** Se muestra en grande en la sección de proyectos */
  featured?: boolean;
};

export type SkillGroup = {
  title: string;
  skills: string[];
};
