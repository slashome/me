import type { Concept } from '../../../entities/concept';
import type { Person } from '../../../entities/person';
import { localizedQuote, type Quote } from '../../../entities/quote';
import { localize, sourceLanguageLabel, type Lang } from '../../../shared/lib/i18n';

export interface QuotePayload {
  slug: string;
  text: string;
  lang: string;
  source?: string;
  author?: { slug: string; name: string };
  subjects: { slug: string; name: string; lang: string }[];
}

export function buildQuotePayload(quote: Quote, people: Map<string, Person>, concepts: Map<string, Concept>, siteLang: Lang): QuotePayload {
  const author = quote.author ? people.get(quote.author) : undefined;
  const shown = localizedQuote(quote, siteLang);
  const subjects = quote.concepts.flatMap((slug) => {
    const concept = concepts.get(slug);
    if (!concept) return [];
    const name = localize(concept.name, siteLang);
    return [{ slug: concept.slug, name: name.text, lang: name.lang }];
  });
  return {
    slug: quote.slug,
    text: shown.text,
    lang: shown.lang,
    source: sourceLanguageLabel(shown, siteLang),
    author: author ? { slug: author.slug, name: author.name } : undefined,
    subjects,
  };
}
