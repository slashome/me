import { isLang, LANG_STORAGE_KEY } from '../../../lib/i18n';

function storeLang(lang: string): void {
  try {
    localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
    return;
  }
}

function carriedHref(base: string): string {
  const url = new URL(base, location.href);
  document.querySelectorAll<HTMLElement>('[data-lang-carry]').forEach((element) => {
    const name = element.dataset.langCarry;
    const value = element.dataset.langCarryValue;
    if (name && value) url.searchParams.set(name, value);
  });
  return url.href;
}

export function bindLanguageLinks(): void {
  document.querySelectorAll<HTMLAnchorElement>('[data-lang-link]').forEach((link) => {
    const base = link.getAttribute('href') ?? link.href;
    const carry = (): void => {
      link.href = carriedHref(base);
    };
    link.addEventListener('click', () => {
      const lang = link.dataset.langLink;
      if (isLang(lang)) storeLang(lang);
      carry();
    });
    link.addEventListener('auxclick', carry);
    link.addEventListener('contextmenu', carry);
  });
}
