import { localize, sourceLanguageLabel, type Lang, type Localized } from '../../../shared/lib/i18n';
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

export const localizedQuote = (quote: Quote, lang: Lang): Localized => localize(quote.text, lang);

export function displayedQuote(quote: Quote, lang: Lang): QuoteDisplay {
  const shown = localizedQuote(quote, lang);
  return {
    original: { text: quote.text.text, lang: quote.text.lang },
    translation: shown.translated ? { text: shown.text, lang: shown.lang } : undefined,
    source: sourceLanguageLabel(shown, lang),
  };
}
