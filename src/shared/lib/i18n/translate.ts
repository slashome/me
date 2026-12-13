import type { Lang } from './locales';
import { en } from './messages/en';
import { es } from './messages/es';
import { fr, type MessageKey, type Messages } from './messages/fr';

const DICTIONARIES: Record<Lang, Messages> = { fr, en, es };

export function t<K extends MessageKey>(lang: Lang, key: K): Messages[K] {
  return DICTIONARIES[lang][key];
}

export const translator =
  (lang: Lang) =>
  <K extends MessageKey>(key: K): Messages[K] =>
    t(lang, key);
