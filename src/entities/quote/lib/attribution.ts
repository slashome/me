import { t, type Lang } from '../../../shared/lib/i18n';
import type { Attribution } from '../model/quote';

export const attributionLabel = (attribution: Attribution, lang: Lang): string => t(lang, `attribution.${attribution}`);
