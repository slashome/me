import { getCollection } from 'astro:content';
import { translatable, type Translatable } from '../../../shared/lib/i18n';

export type Shelf = 'wanted' | 'unread' | 'reading' | 'read';

export interface Book {
  slug: string;
  title: Translatable;
  authors: string[];
  shelf?: Shelf;
  published?: string;
  pinned?: boolean;
  added: string;
}

export const SHELF_ORDER: Shelf[] = ['reading', 'read', 'unread', 'wanted'];

const shelfRank = (shelf?: Shelf): number => (shelf ? SHELF_ORDER.indexOf(shelf) : SHELF_ORDER.length);

export async function books(): Promise<Book[]> {
  return (await getCollection('books', ({ data }) => !data.draft && !data.private))
    .map(({ id, data: { title, lang, translations, credits, shelf, published, pinned, added } }) => ({
      slug: id,
      title: translatable(title, lang, translations, (translation) => translation.title),
      authors: credits.filter((c) => c.roles.includes('author')).map((c) => c.agent.id),
      shelf,
      published,
      pinned,
      added,
    }))
    .sort(
      (a, b) =>
        Number(!!b.pinned) - Number(!!a.pinned) ||
        shelfRank(a.shelf) - shelfRank(b.shelf) ||
        a.added.localeCompare(b.added) ||
        a.slug.localeCompare(b.slug),
    );
}
