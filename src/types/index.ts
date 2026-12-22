import type { LucideIcon } from "lucide-react";

export type NavItem = {
  id: string;
  label: string;
  icon: LucideIcon;
};

export type BioParagraph = {
  paragraph: string;
};

export type Experience = {
  period: string;
  role: string;
  company: string;
  description: string;
  tags: string[];
};

export type Formation = {
  period: string;
  title: string;
  institution: string;
  description: string[];
  icon: LucideIcon;
  active: boolean;
};

export type Project = {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  tags: string[];
  demoUrl: string;
  repoUrl: string;
};

export type SkillGroup = {
  title: string;
  skills: string[];
};
