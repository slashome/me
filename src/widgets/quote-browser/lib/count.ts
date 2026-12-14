import { t, type Lang } from '../../../shared/lib/i18n';

export const quoteCountLabel = (count: number, lang: Lang): string => t(lang, 'quotes.count')(count);
