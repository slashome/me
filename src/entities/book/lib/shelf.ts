import { t, type Lang } from '../../../shared/lib/i18n';
import { SHELF_ORDER, type Shelf } from '../model/book';

export const shelfLabel = (shelf: Shelf, lang: Lang): string => t(lang, `shelf.label.${shelf}`);

export const shelfHeading = (shelf: Shelf, lang: Lang): string => t(lang, `shelf.heading.${shelf}`);

export const shelves = (): Shelf[] => [...SHELF_ORDER];
