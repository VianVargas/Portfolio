export interface NavLink {
  label: string;
  href: string;
}

export interface Site {
  name: string;
  role: string;
  location: string;
  intro: string;
  contactLine: string;
  email: string;
  github: string;
  linkedin: string;
  resume: string;
  nav: NavLink[];
}

export type BlockTone = "royal" | "ink" | "sky" | "mist" | "paper" | "navy";

export type ProjectLayout = "full" | "left" | "right" | "scene";

export interface ProjectImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Project {
  /** Stable key. Also used to look up the project's drawing. */
  id: string;
  title: string;
  summary: string;
  detail: string;
  layout: ProjectLayout;
  tone: BlockTone;
  /** Shown when the project has no drawing. */
  image?: ProjectImage;
}

export interface Experience {
  id: string;
  title: string;
  organization: string;
  period: string;
  points: string[];
  skills?: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  href: string;
}

export interface TechGroup {
  id: string;
  name: string;
  items: string[];
}
