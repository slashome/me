import { getCollection } from 'astro:content';
import { inFileOrder } from '../../../shared/lib/content';
import { translatable, type Translatable } from '../../../shared/lib/i18n';

export interface Concept {
  slug: string;
  name: Translatable;
}

export async function concepts(): Promise<Map<string, Concept>> {
  return new Map(
    inFileOrder(await getCollection('concepts')).map(({ id, data }) => [
      id,
      { slug: id, name: translatable(data.name, data.lang, data.translations, (translation) => translation.name) },
    ]),
  );
}
