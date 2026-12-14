import { localizeWithSource, sourceLanguageLabel, type Lang, type Sourced } from '../../../shared/lib/i18n';
import type { Quote } from '../model/quote';

export interface QuoteLine {
  text: string;
  lang: string;
}

export interface QuoteDisplay {
  original: QuoteLine;
  translation?: QuoteLine;
  source?: string;
}

export const localizedQuote = (quote: Quote, lang: Lang): Sourced => localizeWithSource(quote.text, lang);

export function displayedQuote(quote: Quote, lang: Lang): QuoteDisplay {
  const shown = localizedQuote(quote, lang);
  return {
    original: shown.original,
    translation: shown.translated ? { text: shown.text, lang: shown.lang } : undefined,
    source: sourceLanguageLabel(shown, lang),
  };
}
