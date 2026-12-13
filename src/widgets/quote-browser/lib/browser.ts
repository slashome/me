import '@slashome/lumen/sheet';
import { DEFAULT_LANG, isLang, type Lang } from '../../../shared/lib/i18n';
import { quoteCountLabel } from './count';

const ALL = '';

const pageLang = (): Lang => {
  const lang = document.documentElement.lang;
  return isLang(lang) ? lang : DEFAULT_LANG;
};

function bindFilter(root: HTMLElement): void {
  const group = root.querySelector<HTMLElement>('[data-quote-filter]');
  const count = root.querySelector<HTMLElement>('[data-quote-count]');
  if (!group) return;
  const toggles = [...group.querySelectorAll<HTMLButtonElement>('button[data-subject]')];
  const items = [...root.querySelectorAll<HTMLElement>('[data-quote]')];

  const apply = (subject: string): void => {
    toggles.forEach((toggle) => toggle.setAttribute('aria-pressed', String(toggle.dataset.subject === subject)));
    let shown = 0;
    items.forEach((item) => {
      const match = subject === ALL || (item.dataset.subjects ?? '').split(' ').includes(subject);
      item.hidden = !match;
      if (match) shown += 1;
    });
    if (count) count.textContent = quoteCountLabel(shown, pageLang());
  };

  toggles.forEach((toggle) =>
    toggle.addEventListener('click', () => {
      const subject = toggle.getAttribute('aria-pressed') === 'true' ? ALL : (toggle.dataset.subject ?? ALL);
      apply(subject);
    }),
  );
  group.hidden = false;
}

function bindPeople(root: HTMLElement): void {
  const sheet = root.querySelector<HTMLElement & { open: boolean }>('lu-sheet');
  if (!sheet) return;

  root.querySelectorAll<HTMLButtonElement>('button[data-person]').forEach((button) => {
    const template = root.querySelector<HTMLTemplateElement>(`template[data-person-template="${button.dataset.person}"]`);
    const label = button.nextElementSibling;
    if (!template) return;
    button.hidden = false;
    label?.remove();
    button.addEventListener('click', () => {
      sheet.setAttribute('heading', template.dataset.name ?? '');
      sheet.replaceChildren(template.content.cloneNode(true));
      sheet.open = true;
    });
  });
}

export function bindQuoteBrowser(): void {
  document.querySelectorAll<HTMLElement>('[data-quote-browser]').forEach((root) => {
    bindFilter(root);
    bindPeople(root);
  });
}
