import { getCollection } from 'astro:content';
import { PEN_NAME } from '../../../shared/config';
import { inFileOrder } from '../../../shared/lib/content';

export type QuoteKind = 'citation' | 'aphorisme';

export type Attribution = 'misattributed' | 'disputed' | 'altered';

export interface Credit {
  agent: string;
  roles: string[];
}

interface Translation {
  lang: string;
  text: string;
}

export interface Quote {
  slug: string;
  kind: QuoteKind;
  text: string;
  lang?: string;
  translation?: Translation;
  author?: string;
  people: string[];
  concepts: string[];
  attribution?: Attribution;
}

const SITE_LANG = 'fr';

const isPublic = (record: { draft?: boolean; private?: boolean }): boolean => !record.draft && !record.private;

type Translations = Partial<Record<string, { text: string }>>;

interface IdRef {
  id: string;
}

function siteTranslation(lang: string, translations: Translations = {}): Translation | undefined {
  const translation = lang === SITE_LANG ? undefined : translations[SITE_LANG];
  return translation ? { lang: SITE_LANG, text: translation.text } : undefined;
}

function mainAuthor(credits: { agent: IdRef; roles: string[] }[]): string | undefined {
  return (credits.find((c) => c.roles.includes('author')) ?? credits[0])?.agent.id;
}

const ids = (refs: IdRef[] = []): string[] => refs.map((ref) => ref.id);

async function citations(): Promise<Quote[]> {
  return inFileOrder(await getCollection('quotes', ({ data }) => isPublic(data))).map(
    ({ id, data: { text, lang, translations, credits, concepts, attribution } }): Quote => ({
      slug: id,
      kind: 'citation',
      text,
      lang,
      translation: siteTranslation(lang, translations),
      author: mainAuthor(credits),
      people: [...new Set(credits.map((c) => c.agent.id))],
      concepts: ids(concepts),
      attribution,
    }),
  );
}

async function aphorisms(): Promise<Quote[]> {
  return inFileOrder(await getCollection('aphorisms', ({ data }) => isPublic(data))).map(
    ({ id, data: { text, lang, translations, concepts } }): Quote => ({
      slug: id,
      kind: 'aphorisme',
      text,
      lang,
      translation: siteTranslation(lang, translations),
      author: PEN_NAME.slug,
      people: [PEN_NAME.slug],
      concepts: ids(concepts),
    }),
  );
}

export async function quotes(): Promise<Quote[]> {
  return [...(await citations()), ...(await aphorisms())];
}
