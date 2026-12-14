import type { Lang } from '../../../shared/lib/i18n';
import type { Quote } from '../model/quote';
import { displayedQuote } from './localized';

const hash = (value: string): number => [...value].reduce((acc, char) => (acc * 31 + char.charCodeAt(0)) >>> 0, 7);

export function pickQuote(all: Quote[], lang: Lang, maxLength = 160): Quote | undefined {
  const fits = (q: Quote): boolean => {
    const { original, translation } = displayedQuote(q, lang);
    return original.text.length <= maxLength && (translation?.text.length ?? 0) <= maxLength;
  };
  const readable = all.filter((q) => q.kind === 'citation' && fits(q));
  return readable.reduce<Quote | undefined>((best, q) => (!best || hash(q.slug) < hash(best.slug) ? q : best), undefined);
}
