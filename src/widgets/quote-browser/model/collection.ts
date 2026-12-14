import type { Concept } from '../../../entities/concept';
import type { Person } from '../../../entities/person';
import { attributionLabel, displayedQuote, type Quote, type QuoteLine } from '../../../entities/quote';
import { localize, sourceLanguageLabel, type Lang } from '../../../shared/lib/i18n';

export interface QuoteEntry {
  slug: string;
  original: QuoteLine;
  translation?: QuoteLine;
  source?: string;
  attribution?: string;
  author?: string;
  subjects: string[];
}

export interface PersonEntry {
  name: string;
  bio?: { text: string; lang: string; source?: string };
  quotes: string[];
}

export interface SubjectEntry {
  text: string;
  lang: string;
}

export interface QuoteCollection {
  quotes: QuoteEntry[];
  people: Record<string, PersonEntry>;
  subjects: Record<string, SubjectEntry>;
}

function personEntry(person: Person, quotes: Quote[], lang: Lang): PersonEntry {
  const bio = person.bio && localize(person.bio, lang);
  return {
    name: person.name,
    bio: bio ? { text: bio.text, lang: bio.lang, source: sourceLanguageLabel(bio, lang) } : undefined,
    quotes: quotes.filter((quote) => quote.people.includes(person.slug)).map((quote) => quote.slug),
  };
}

export function buildQuoteCollection(quotes: Quote[], people: Map<string, Person>, concepts: Map<string, Concept>, lang: Lang): QuoteCollection {
  const subjects: Record<string, SubjectEntry> = {};
  const authors: Record<string, PersonEntry> = {};

  const entries = quotes.map((quote): QuoteEntry => {
    const known = quote.concepts.filter((slug) => {
      const concept = concepts.get(slug);
      if (!concept) return false;
      const name = localize(concept.name, lang);
      subjects[slug] = { text: name.text, lang: name.lang };
      return true;
    });
    const author = quote.author ? people.get(quote.author) : undefined;
    if (author && !authors[author.slug]) authors[author.slug] = personEntry(author, quotes, lang);
    return {
      slug: quote.slug,
      ...displayedQuote(quote, lang),
      attribution: quote.attribution && attributionLabel(quote.attribution, lang),
      author: author?.slug,
      subjects: known,
    };
  });

  return { quotes: entries, people: authors, subjects };
}
