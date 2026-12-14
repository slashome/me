import { getCollection } from 'astro:content';
import { PEN_NAME } from '../../../shared/config';
import { translatable, type Translatable } from '../../../shared/lib/i18n';

export type QuoteKind = 'citation' | 'aphorisme';

export type Attribution = 'misattributed' | 'disputed' | 'altered';

export interface Credit {
  agent: string;
  roles: string[];
}

export interface Quote {
  slug: string;
  kind: QuoteKind;
  title: Translatable;
  text: Translatable;
  author?: string;
  people: string[];
  concepts: string[];
  attribution?: Attribution;
}

interface IdRef {
  id: string;
}

interface QuoteText {
  title: string;
  text: string;
  lang: string;
  translations?: Partial<Record<string, { title?: string; text: string }>>;
}

const isPublic = (record: { draft?: boolean; private?: boolean }): boolean => !record.draft && !record.private;

const texts = ({ title, text, lang, translations }: QuoteText): Pick<Quote, 'title' | 'text'> => ({
  title: translatable(title, lang, translations, (translation) => translation.title),
  text: translatable(text, lang, translations, (translation) => translation.text),
});

function mainAuthor(credits: { agent: IdRef; roles: string[] }[]): string | undefined {
  return (credits.find((c) => c.roles.includes('author')) ?? credits[0])?.agent.id;
}

const ids = (refs: IdRef[] = []): string[] => refs.map((ref) => ref.id);

const oldestFirst = <T extends { id: string }>(date: (entry: T) => string) => (a: T, b: T): number =>
  date(a).localeCompare(date(b)) || a.id.localeCompare(b.id);

async function citations(): Promise<Quote[]> {
  return (await getCollection('quotes', ({ data }) => isPublic(data))).sort(oldestFirst(({ data }) => data.added)).map(
    ({ id, data }): Quote => ({
      slug: id,
      kind: 'citation',
      ...texts(data),
      author: mainAuthor(data.credits),
      people: [...new Set(data.credits.map((c) => c.agent.id))],
      concepts: ids(data.concepts),
      attribution: data.attribution,
    }),
  );
}

async function aphorisms(): Promise<Quote[]> {
  return (await getCollection('aphorisms', ({ data }) => isPublic(data))).sort(oldestFirst(({ data }) => data.published)).map(
    ({ id, data }): Quote => ({
      slug: id,
      kind: 'aphorisme',
      ...texts(data),
      author: PEN_NAME.slug,
      people: [PEN_NAME.slug],
      concepts: ids(data.concepts),
    }),
  );
}

export async function quotes(): Promise<Quote[]> {
  return [...(await citations()), ...(await aphorisms())];
}
