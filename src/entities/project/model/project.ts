import { getCollection } from 'astro:content';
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

const STATUS_ORDER: ProjectStatus[] = ['actif', 'dormant', 'archive'];

const byPriority = (a: Project, b: Project): number =>
  Number(!!b.featured) - Number(!!a.featured) ||
  STATUS_ORDER.indexOf(a.status) - STATUS_ORDER.indexOf(b.status) ||
  a.name.localeCompare(b.name) ||
  a.slug.localeCompare(b.slug);

export async function projects(): Promise<Project[]> {
  return (await getCollection('projects')).map(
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
  ).sort(byPriority);
}
