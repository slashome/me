import { getCollection } from 'astro:content';
import { inFileOrder } from '../../../shared/lib/content';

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

export async function projects(): Promise<Project[]> {
  const all = inFileOrder(await getCollection('projects')).map(
    ({ id, data: { name, description, status, kind, repo, links, tags, language, featured } }): Project => ({
      slug: id,
      name,
      description,
      status,
      kind,
      repo,
      links,
      tags,
      language,
      featured,
    }),
  );
  return [...all.filter((p) => p.featured), ...all.filter((p) => !p.featured)];
}
