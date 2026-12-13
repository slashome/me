import { DEFAULT_LANG, isLang, LOCALES, type Lang } from './locales';

const LANG_PREFIX = new RegExp(`^/(${LOCALES.join('|')})(?=/|$)`);

export function getLangFromUrl(url: URL): Lang {
  const [, segment] = url.pathname.split('/');
  return isLang(segment) ? segment : DEFAULT_LANG;
}

export const stripLang = (path: string): string => path.replace(LANG_PREFIX, '') || '/';

export function localizePath(path: string, lang: Lang): string {
  const bare = stripLang(path);
  return bare === '/' ? `/${lang}/` : `/${lang}${bare.startsWith('/') ? bare : `/${bare}`}`;
}
