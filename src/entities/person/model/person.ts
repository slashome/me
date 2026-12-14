import { getCollection } from 'astro:content';
import { PEN_NAME } from '../../../shared/config';
import { translatable, type Translatable } from '../../../shared/lib/i18n';

export interface Person {
  slug: string;
  name: string;
  sortName?: string;
  bio?: Translatable;
  nicknames: Translatable[];
}

const NO_LANGUAGE = 'zxx';

const sortKey = (person: Pick<Person, 'name' | 'sortName'>): string => person.sortName ?? person.name;

export async function people(): Promise<Map<string, Person>> {
  const agents = (await getCollection('people', ({ data }) => data.kind !== 'software')).map(
    ({ id, data: { name, sortName, lang, bio, translations, nicknames = [] } }): Person => ({
      slug: id,
      name,
      sortName,
      bio: bio && lang ? translatable(bio, lang, translations, (translation) => translation.bio) : undefined,
      nicknames: nicknames.map((nickname) =>
        translatable(nickname.text, nickname.lang ?? NO_LANGUAGE, nickname.translations, (translation) => translation.text),
      ),
    }),
  );
  return new Map(
    [...agents, { slug: PEN_NAME.slug, name: PEN_NAME.name, sortName: PEN_NAME.sortName, nicknames: [] }]
      .sort((a, b) => sortKey(a).localeCompare(sortKey(b), 'fr') || a.slug.localeCompare(b.slug))
      .map((person) => [person.slug, person]),
  );
}
