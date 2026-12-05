import { readKeyed } from '../../../shared/lib/content';

export interface Concept {
  slug: string;
  name: string;
}

export function concepts(): Map<string, Concept> {
  return new Map(readKeyed<{ name: string }>('concepts.json').map(({ slug, name }) => [slug, { slug, name }]));
}
