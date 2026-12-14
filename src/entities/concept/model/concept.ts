import { getCollection } from 'astro:content';
import { translatable, type Translatable } from '../../../shared/lib/i18n';

export interface Concept {
  slug: string;
  name: Translatable;
}

export async function concepts(): Promise<Map<string, Concept>> {
  return new Map(
    (await getCollection('concepts'))
      .sort((a, b) => a.id.localeCompare(b.id))
      .map(({ id, data }) => [
      id,
      { slug: id, name: translatable(data.name, data.lang, data.translations, (translation) => translation.name) },
    ]),
  );
}
