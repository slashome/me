import { localizePath, type Lang } from '../../../shared/lib/i18n';

export const QUOTES_PER_PAGE = 24;

export const SUBJECT_PARAM = 'sujet';

export const quotesPageHref = (lang: Lang, page: number): string =>
  localizePath(page > 1 ? `/culture/quotes/${page}/` : '/culture/quotes/', lang);

export const quotesDataHref = (lang: Lang): string => localizePath('/culture/quotes/quotes.json', lang);
