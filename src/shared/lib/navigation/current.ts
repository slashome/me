export type Current = 'page' | 'true' | undefined;

const trimSlash = (path: string): string => path.replace(/\/+$/, '') || '/';

export function currentState(href: string, pathname: string, match?: string): Current {
  const link = trimSlash(href);
  const page = trimSlash(pathname);
  if (link === page) return 'page';
  const prefix = match ? trimSlash(match) : link;
  if (prefix !== '/' && (page === prefix || page.startsWith(`${prefix}/`))) return 'true';
  return undefined;
}
