import { readKeyed } from '../../../shared/lib/content';

export type ProjectStatus = 'actif' | 'dormant' | 'archive';

export interface ProjectLink {
  label: string;
  url: string;
}

export interface Project {
  slug: string;
  name: string;
  description: string;
  status: ProjectStatus;
  kind?: string;
  repo?: string;
  links?: ProjectLink[];
  tags?: string[];
  language?: string;
  featured?: boolean;
}

export function projects(): Project[] {
  const all = readKeyed<Omit<Project, 'slug'>>('projects.json');
  return [...all.filter((p) => p.featured), ...all.filter((p) => !p.featured)];
}
