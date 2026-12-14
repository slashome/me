import { getCollection } from 'astro:content';
import { inFileOrder } from '../../../shared/lib/content';
import { translatable, type Translatable } from '../../../shared/lib/i18n';

export type ProjectStatus = 'actif' | 'dormant' | 'archive';

export interface ProjectLink {
  label: string;
  url: string;
}

export interface Project {
  slug: string;
  name: string;
  description: Translatable;
  tags: Translatable<string[]>;
  status: ProjectStatus;
  kind?: string;
  repo?: string;
  links?: ProjectLink[];
  language?: string;
  featured?: boolean;
}

export async function projects(): Promise<Project[]> {
  const all = inFileOrder(await getCollection('projects')).map(
    ({ id, data: { name, lang, description, translations, status, kind, repo, links, tags = [], language, featured } }): Project => ({
      slug: id,
      name,
      description: translatable(description, lang, translations, (translation) => translation.description),
      tags: translatable(tags, lang, translations, (translation) => translation.tags),
      status,
      kind,
      repo,
      links,
      language,
      featured,
    }),
  );
  return [...all.filter((p) => p.featured), ...all.filter((p) => !p.featured)];
}
