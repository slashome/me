export interface NavItem {
  href: string;
  label: string;
  match?: string;
}

export const NAVIGATION: NavItem[] = [
  { href: '/', label: 'Accueil' },
  { href: '/projects/', label: 'Projets' },
  { href: '/profile/', label: 'Profil' },
  { href: '/blog/', label: 'Blog' },
  { href: '/culture/quotes/', label: 'Culture', match: '/culture/' },
];
