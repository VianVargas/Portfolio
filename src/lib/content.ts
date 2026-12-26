import { certifications } from "@/content/certifications";
import { experience } from "@/content/experience";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import { techStack } from "@/content/tech-stack";
import type {
  Certification,
  Experience,
  Project,
  Site,
  TechGroup,
} from "@/types/content";

// The only place that reads content. These are async so a CMS can replace the
// local files without changing any callers.

export async function getSite(): Promise<Site> {
  return site;
}

export async function getProjects(): Promise<Project[]> {
  return projects;
}

export async function getExperience(): Promise<Experience[]> {
  return experience;
}

export async function getCertifications(): Promise<Certification[]> {
  return certifications;
}

export async function getTechStack(): Promise<TechGroup[]> {
  return techStack;
}
