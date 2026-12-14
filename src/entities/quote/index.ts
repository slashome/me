export { default as QuoteCard } from './ui/QuoteCard.astro';
export { quotes } from './model/quote';
export { pickQuote } from './lib/pick';
export { attributionLabel } from './lib/attribution';
export { displayedQuote, localizedQuote, type QuoteDisplay, type QuoteLine } from './lib/localized';
export type { Attribution, Credit, Quote, QuoteKind } from './model/quote';
