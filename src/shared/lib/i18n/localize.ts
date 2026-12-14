import type { Lang } from './locales';

export interface Translatable<T = string> {
  text: T;
  lang: string;
  translations: Partial<Record<string, T>>;
}

export interface Localized<T = string> {
  text: T;
  lang: string;
  sourceLang?: string;
  translated: boolean;
}

export function localize<T>(field: Translatable<T>, siteLang: Lang): Localized<T> {
  if (field.lang === siteLang) return { text: field.text, lang: field.lang, translated: false };
  const translation = field.translations[siteLang];
  if (translation !== undefined) return { text: translation, lang: siteLang, sourceLang: field.lang, translated: true };
  return { text: field.text, lang: field.lang, sourceLang: field.lang, translated: false };
}

export function translatable<T, R>(
  text: T,
  lang: string,
  translations: Partial<Record<string, R>> | undefined,
  read: (translation: R) => T | undefined,
): Translatable<T> {
  const entries = Object.entries(translations ?? {}).flatMap(([code, translation]) => {
    const value = translation === undefined ? undefined : read(translation);
    return value === undefined ? [] : [[code, value] as const];
  });
  return { text, lang, translations: Object.fromEntries(entries) as Partial<Record<string, T>> };
}
