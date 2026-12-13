import { readKeyed } from '../../../shared/lib/content';

export type Shelf = 'wanted' | 'unread' | 'reading' | 'read';

export interface Book {
  slug: string;
  title: string;
  authors: string[];
  shelf?: Shelf;
  published?: string;
  pinned?: boolean;
}

interface BookRecord {
  title: string;
  credits: { agent: string; roles: string[] }[];
  shelf?: Shelf;
  published?: string;
  pinned?: boolean;
  draft?: boolean;
  private?: boolean;
}

export const SHELF_ORDER: Shelf[] = ['reading', 'read', 'unread', 'wanted'];

const shelfRank = (shelf?: Shelf): number => (shelf ? SHELF_ORDER.indexOf(shelf) : SHELF_ORDER.length);

export function books(): Book[] {
  return readKeyed<BookRecord>('items/livres.json')
    .filter((record) => !record.draft && !record.private)
    .map(({ slug, title, credits, shelf, published, pinned }) => ({
      slug,
      title,
      authors: credits.filter((c) => c.roles.includes('author')).map((c) => c.agent),
      shelf,
      published,
      pinned,
    }))
    .sort((a, b) => Number(!!b.pinned) - Number(!!a.pinned) || shelfRank(a.shelf) - shelfRank(b.shelf));
}
