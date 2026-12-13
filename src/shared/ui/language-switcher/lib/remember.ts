import { isLang, LANG_STORAGE_KEY } from '../../../lib/i18n';

function storeLang(lang: string): void {
  try {
    localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
    return;
  }
}

export function bindLanguageLinks(): void {
  document.querySelectorAll<HTMLAnchorElement>('[data-lang-link]').forEach((link) =>
    link.addEventListener('click', () => {
      const lang = link.dataset.langLink;
      if (isLang(lang)) storeLang(lang);
    }),
  );
}
