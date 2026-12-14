import { PEN_NAME } from '../../../shared/config';
import { readKeyed } from '../../../shared/lib/content';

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

interface CitationRecord {
  text?: string;
  lang?: string;
  translations?: Translation[];
  credits: Credit[];
  concepts?: string[];
  attribution?: Attribution;
  draft?: boolean;
  private?: boolean;
}

interface AphorismRecord {
  kind: string;
  text?: string;
  lang?: string;
  translations?: Translation[];
  concepts?: string[];
  draft?: boolean;
  private?: boolean;
}

const SITE_LANG = 'fr';

const isPublic = (record: { draft?: boolean; private?: boolean }): boolean => !record.draft && !record.private;

function siteTranslation(lang: string | undefined, translations: Translation[] = []): Translation | undefined {
  return lang === SITE_LANG ? undefined : translations.find((t) => t.lang === SITE_LANG);
}

function mainAuthor(credits: Credit[]): string | undefined {
  return (credits.find((c) => c.roles.includes('author')) ?? credits[0])?.agent;
}

function citations(): Quote[] {
  return readKeyed<CitationRecord>('items/citations.json')
    .filter(isPublic)
    .flatMap(({ slug, text, lang, translations, credits, concepts, attribution }): Quote[] =>
      text
        ? [
            {
              slug,
              kind: 'citation',
              text,
              lang,
              translation: siteTranslation(lang, translations),
              author: mainAuthor(credits),
              people: [...new Set(credits.map((c) => c.agent))],
              concepts: concepts ?? [],
              attribution,
            },
          ]
        : [],
    );
}

function aphorisms(): Quote[] {
  return readKeyed<AphorismRecord>('journal/aphorismes.json')
    .filter((record) => record.kind === 'aphorisme' && isPublic(record))
    .flatMap(({ slug, text, lang, translations, concepts }): Quote[] =>
      text
        ? [
            {
              slug,
              kind: 'aphorisme',
              text,
              lang,
              translation: siteTranslation(lang, translations),
              author: PEN_NAME.slug,
              people: [PEN_NAME.slug],
              concepts: concepts ?? [],
            },
          ]
        : [],
    );
}

export function quotes(): Quote[] {
  return [...citations(), ...aphorisms()];
}
