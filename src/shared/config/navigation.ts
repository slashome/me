import { localizePath, t, type Lang, type MessageKey } from '../lib/i18n';
import type { NavLink } from '../lib/navigation';

export type NavItem = NavLink;

interface NavEntry {
  href: string;
  label: MessageKey & `nav.${string}`;
  match?: string;
  exact?: boolean;
}

const MAIN: NavEntry[] = [
  { href: '/', label: 'nav.home', exact: true },
  { href: '/projects/', label: 'nav.projects' },
  { href: '/profile/', label: 'nav.profile' },
  { href: '/blog/', label: 'nav.blog' },
  { href: '/culture/quotes/', label: 'nav.culture', match: '/culture/' },
];

const CULTURE: NavEntry[] = [
  { href: '/culture/quotes/', label: 'nav.quotes' },
  { href: '/culture/books/', label: 'nav.books' },
];

const localizeEntries = (entries: NavEntry[], lang: Lang): NavItem[] =>
  entries.map(({ href, label, match, exact }) => ({
    href: localizePath(href, lang),
    label: t(lang, label),
    match: match && localizePath(match, lang),
    exact,
  }));

export const navigation = (lang: Lang): NavItem[] => localizeEntries(MAIN, lang);

export const cultureNavigation = (lang: Lang): NavItem[] => localizeEntries(CULTURE, lang);
