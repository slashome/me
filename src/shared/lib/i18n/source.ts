import type { Lang } from './locales';
import type { Sourced } from './localize';
import { t } from './translate';

export function sourceLanguageLabel(sourced: Sourced<unknown>, siteLang: Lang): string | undefined {
  if (sourced.translated) return t(siteLang, 'content.translatedFrom')(sourced.original.lang);
  return sourced.lang === siteLang ? undefined : t(siteLang, 'content.originalIn')(sourced.lang);
}
