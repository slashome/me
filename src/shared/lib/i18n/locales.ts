export const LOCALES = ['fr', 'en', 'es'] as const;

export type Lang = (typeof LOCALES)[number];

export const DEFAULT_LANG: Lang = 'fr';

export const LANG_STORAGE_KEY = 'lang';

export const isLang = (value: unknown): value is Lang => LOCALES.some((lang) => lang === value);

export const langParams = (): { params: { lang: Lang } }[] => LOCALES.map((lang) => ({ params: { lang } }));
