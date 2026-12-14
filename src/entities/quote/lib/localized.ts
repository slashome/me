import { localize, type Lang, type Localized } from '../../../shared/lib/i18n';
import type { Quote } from '../model/quote';

export const localizedQuote = (quote: Quote, lang: Lang): Localized => localize(quote.text, lang);
