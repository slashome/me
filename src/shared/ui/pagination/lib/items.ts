export type PaginationItem =
  | { kind: 'page'; page: number; compact: boolean }
  | { kind: 'gap'; wide: boolean; compact: boolean };

function visiblePages(current: number, total: number, siblings: number): Set<number> {
  const pages = new Set<number>([1, total]);
  for (let page = current - siblings; page <= current + siblings; page += 1) {
    if (page >= 1 && page <= total) pages.add(page);
  }
  for (let page = 2; page < total; page += 1) {
    if (pages.has(page - 1) && pages.has(page + 1)) pages.add(page);
  }
  return pages;
}

export function paginationItems(current: number, total: number, siblings = 1): PaginationItem[] {
  if (total < 1) return [];
  const wide = visiblePages(current, total, siblings);
  const compact = visiblePages(current, total, 0);
  const items: PaginationItem[] = [];
  let lastWide = 0;
  let lastCompact = 0;
  for (let page = 1; page <= total; page += 1) {
    if (!wide.has(page)) continue;
    const inCompact = compact.has(page);
    const wideGap = page - lastWide > 1;
    const compactGap = inCompact && page - lastCompact > 1;
    if (wideGap || compactGap) items.push({ kind: 'gap', wide: wideGap, compact: compactGap });
    items.push({ kind: 'page', page, compact: inCompact });
    lastWide = page;
    if (inCompact) lastCompact = page;
  }
  return items;
}
