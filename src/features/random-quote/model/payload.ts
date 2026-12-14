import type { Concept } from '../../../entities/concept';
import type { Person } from '../../../entities/person';
import { displayedQuote, type Quote, type QuoteLine } from '../../../entities/quote';
import { localize, type Lang } from '../../../shared/lib/i18n';

export interface QuotePayload {
  slug: string;
  original: QuoteLine;
  translation?: QuoteLine;
  source?: string;
  author?: { slug: string; name: string };
  subjects: { slug: string; name: string; lang: string }[];
}

export function buildQuotePayload(quote: Quote, people: Map<string, Person>, concepts: Map<string, Concept>, siteLang: Lang): QuotePayload {
  const author = quote.author ? people.get(quote.author) : undefined;
  const subjects = quote.concepts.flatMap((slug) => {
    const concept = concepts.get(slug);
    if (!concept) return [];
    const name = localize(concept.name, siteLang);
    return [{ slug: concept.slug, name: name.text, lang: name.lang }];
  });
  return {
    slug: quote.slug,
    ...displayedQuote(quote, siteLang),
    author: author ? { slug: author.slug, name: author.name } : undefined,
    subjects,
  };
}
