import type { Lang } from './locales';

export interface Translatable<T = string> {
  text: T;
  lang: string;
  translations: Partial<Record<string, T>>;
}

export interface Localized<T = string> {
  text: T;
  lang: string;
}

export interface Sourced<T = string> extends Localized<T> {
  original: Localized<T>;
  translated: boolean;
}

export function localize<T>(field: Translatable<T>, siteLang: Lang): Localized<T> {
  const translation = field.lang === siteLang ? undefined : field.translations[siteLang];
  return translation === undefined ? { text: field.text, lang: field.lang } : { text: translation, lang: siteLang };
}

export function localizeWithSource<T>(field: Translatable<T>, siteLang: Lang): Sourced<T> {
  const shown = localize(field, siteLang);
  return { ...shown, original: { text: field.text, lang: field.lang }, translated: shown.lang !== field.lang };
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
