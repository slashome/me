import { DEFAULT_LANG, localize, type Lang, type Localized } from '../../../shared/lib/i18n';
import type { Quote } from '../model/quote';

export function localizedQuote(quote: Quote, lang: Lang): Localized {
  const translations = quote.translation ? { [quote.translation.lang]: quote.translation.text } : {};
  return localize({ text: quote.text, lang: quote.lang ?? DEFAULT_LANG, translations }, lang);
}
