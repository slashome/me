import { SHELF_ORDER, type Shelf } from '../model/book';

const SHELF_LABELS: Record<Shelf, string> = {
  reading: 'en cours',
  read: 'lu',
  unread: 'à lire',
  wanted: 'souhaité',
};

const SHELF_HEADINGS: Record<Shelf, string> = {
  reading: 'En cours',
  read: 'Lus',
  unread: 'À lire',
  wanted: 'Souhaités',
};

export const shelfLabel = (shelf: Shelf): string => SHELF_LABELS[shelf];

export const shelfHeading = (shelf: Shelf): string => SHELF_HEADINGS[shelf];

export const shelves = (): Shelf[] => [...SHELF_ORDER];
