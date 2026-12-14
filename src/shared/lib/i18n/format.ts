import type { Lang } from './locales';

export const languageName = (code: string, inLang: string): string =>
  new Intl.DisplayNames(inLang, { type: 'language' }).of(code) ?? code;

export const endonym = (lang: Lang): string => {
  const name = languageName(lang, lang);
  return name.charAt(0).toLocaleUpperCase(lang) + name.slice(1);
};

export const longDate = (date: Date, lang: Lang): string => new Intl.DateTimeFormat(lang, { dateStyle: 'long' }).format(date);

export const dateParts = (date: Date, lang: Lang): { day: string; monthYear: string } => ({
  day: new Intl.DateTimeFormat(lang, { day: 'numeric' }).format(date),
  monthYear: new Intl.DateTimeFormat(lang, { month: 'short', year: 'numeric' }).format(date),
});
