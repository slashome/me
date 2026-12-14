type Current = 'page' | 'true' | undefined;

const trimSlash = (path: string): string => path.replace(/\/+$/, '') || '/';

export function currentState(href: string, pathname: string): Current {
  const link = trimSlash(href);
  const page = trimSlash(pathname);
  if (link === page) return 'page';
  if (link !== '/' && page.startsWith(`${link}/`)) return 'true';
  return undefined;
}
