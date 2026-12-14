import { APPEARANCE_STORAGE_KEY, isAppearance, type Appearance } from '../model/appearance';

const darkSchemeQuery = (): MediaQueryList => window.matchMedia('(prefers-color-scheme: dark)');

export function currentAppearance(): Appearance {
  const chosen = document.documentElement.dataset.appearance;
  if (isAppearance(chosen)) return chosen;
  return darkSchemeQuery().matches ? 'dark' : 'light';
}

function storeAppearance(appearance: Appearance): void {
  try {
    localStorage.setItem(APPEARANCE_STORAGE_KEY, appearance);
  } catch {
    return;
  }
}

export function bindAppearanceToggles(): void {
  const toggles = document.querySelectorAll<HTMLButtonElement>('[data-appearance-toggle]');

  const render = (): void => {
    const pressed = String(currentAppearance() === 'dark');
    toggles.forEach((toggle) => toggle.setAttribute('aria-pressed', pressed));
  };

  toggles.forEach((toggle) =>
    toggle.addEventListener('click', () => {
      const next: Appearance = currentAppearance() === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.appearance = next;
      storeAppearance(next);
      render();
    }),
  );

  darkSchemeQuery().addEventListener('change', render);
  render();
}
