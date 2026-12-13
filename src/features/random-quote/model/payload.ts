import type { Concept } from '../../../entities/concept';
import type { Person } from '../../../entities/person';
import type { Quote } from '../../../entities/quote';

export interface QuotePayload {
  slug: string;
  text: string;
  lang?: string;
  translation?: { lang: string; text: string };
  author?: { slug: string; name: string };
  subjects: { slug: string; name: string }[];
}

export function buildQuotePayloads(quotes: Quote[], people: Map<string, Person>, concepts: Map<string, Concept>): QuotePayload[] {
  return quotes.map((quote) => {
    const author = quote.author ? people.get(quote.author) : undefined;
    const subjects = quote.concepts.flatMap((slug) => {
      const concept = concepts.get(slug);
      return concept ? [{ slug: concept.slug, name: concept.name }] : [];
    });
    return {
      slug: quote.slug,
      text: quote.text,
      lang: quote.lang,
      translation: quote.translation ? { lang: quote.translation.lang, text: quote.translation.text } : undefined,
      author: author ? { slug: author.slug, name: author.name } : undefined,
      subjects,
    };
  });
}
