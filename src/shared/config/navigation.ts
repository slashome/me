import type { NavLink } from '../lib/navigation';

export type NavItem = NavLink;

export const NAVIGATION: NavItem[] = [
  { href: '/', label: 'Accueil' },
  { href: '/projects/', label: 'Projets' },
  { href: '/profile/', label: 'Profil' },
  { href: '/blog/', label: 'Blog' },
  { href: '/culture/quotes/', label: 'Culture', match: '/culture/' },
];

export const CULTURE_NAVIGATION: NavItem[] = [
  { href: '/culture/quotes/', label: 'Citations' },
  { href: '/culture/books/', label: 'Livres' },
];
