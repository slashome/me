import type { Lang } from './locales';
import type { Localized } from './localize';
import { t } from './translate';

export function sourceLanguageLabel(localized: Localized<unknown>, siteLang: Lang): string | undefined {
  if (!localized.sourceLang) return undefined;
  return localized.translated
    ? t(siteLang, 'content.translatedFrom')(localized.sourceLang)
    : t(siteLang, 'content.originalIn')(localized.sourceLang);
}
