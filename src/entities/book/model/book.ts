import { getCollection } from 'astro:content';
import { inFileOrder } from '../../../shared/lib/content';

export type Shelf = 'wanted' | 'unread' | 'reading' | 'read';

export interface Book {
  slug: string;
  title: string;
  authors: string[];
  shelf?: Shelf;
  published?: string;
  pinned?: boolean;
}

export const SHELF_ORDER: Shelf[] = ['reading', 'read', 'unread', 'wanted'];

const shelfRank = (shelf?: Shelf): number => (shelf ? SHELF_ORDER.indexOf(shelf) : SHELF_ORDER.length);

export async function books(): Promise<Book[]> {
  return inFileOrder(await getCollection('books', ({ data }) => !data.draft && !data.private))
    .map(({ id, data: { title, credits, shelf, published, pinned } }) => ({
      slug: id,
      title,
      authors: credits.filter((c) => c.roles.includes('author')).map((c) => c.agent.id),
      shelf,
      published,
      pinned,
    }))
    .sort((a, b) => Number(!!b.pinned) - Number(!!a.pinned) || shelfRank(a.shelf) - shelfRank(b.shelf));
}
