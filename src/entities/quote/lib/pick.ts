import type { Quote } from '../model/quote';

const hash = (value: string): number => [...value].reduce((acc, char) => (acc * 31 + char.charCodeAt(0)) >>> 0, 7);

export function pickQuote(all: Quote[], maxLength = 160): Quote | undefined {
  const readable = all.filter((q) => q.kind === 'citation' && (q.translation ?? q).text.length <= maxLength);
  return readable.reduce<Quote | undefined>((best, q) => (!best || hash(q.slug) < hash(best.slug) ? q : best), undefined);
}
