import type { Shelf } from '../model/book';

const SHELF_LABELS: Record<Shelf, string> = {
  reading: 'en cours',
  read: 'lu',
  unread: 'à lire',
  wanted: 'souhaité',
};

export const shelfLabel = (shelf: Shelf): string => SHELF_LABELS[shelf];
