export type Appearance = 'light' | 'dark';

export const APPEARANCE_STORAGE_KEY = 'appearance';

export function isAppearance(value: unknown): value is Appearance {
  return value === 'light' || value === 'dark';
}
