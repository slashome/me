import { getCollection } from 'astro:content';
import { PEN_NAME } from '../../../shared/config';
import { inFileOrder } from '../../../shared/lib/content';

export interface Person {
  slug: string;
  name: string;
  sortName?: string;
  bio?: string;
}

export async function people(): Promise<Map<string, Person>> {
  const agents = inFileOrder(await getCollection('people')).map(
    ({ id, data: { name, sortName, bio } }): Person => ({ slug: id, name, sortName, bio }),
  );
  return new Map([...agents, { slug: PEN_NAME.slug, name: PEN_NAME.name }].map((person) => [person.slug, person]));
}
