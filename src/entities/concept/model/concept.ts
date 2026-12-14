import { getCollection } from 'astro:content';
import { inFileOrder } from '../../../shared/lib/content';

export interface Concept {
  slug: string;
  name: string;
}

export async function concepts(): Promise<Map<string, Concept>> {
  return new Map(inFileOrder(await getCollection('concepts')).map(({ id, data }) => [id, { slug: id, name: data.name }]));
}
