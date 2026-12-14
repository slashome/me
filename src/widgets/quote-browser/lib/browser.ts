import '@slashome/lumen/sheet';
import { DEFAULT_LANG, isLang, type Lang } from '../../../shared/lib/i18n';
import { SUBJECT_PARAM } from '../config/pages';
import type { QuoteCollection } from '../model/collection';
import { quoteCountLabel } from './count';
import { renderPersonTemplate, renderQuoteItem } from './render';

const ALL = '';

const pageLang = (): Lang => {
  const lang = document.documentElement.lang;
  return isLang(lang) ? lang : DEFAULT_LANG;
};

interface Parts {
  root: HTMLElement;
  group: HTMLElement;
  toggles: HTMLButtonElement[];
  count: HTMLElement | null;
  page: HTMLElement;
  results: HTMLElement;
  pagination: HTMLElement | null;
  quoteSkeleton: HTMLTemplateElement;
  personSkeleton: HTMLTemplateElement | null;
}

function findParts(root: HTMLElement): Parts | undefined {
  const group = root.querySelector<HTMLElement>('[data-quote-filter]');
  const page = root.querySelector<HTMLElement>('[data-quote-page]');
  const results = root.querySelector<HTMLElement>('[data-quote-results]');
  const quoteSkeleton = root.querySelector<HTMLTemplateElement>('template[data-quote-skeleton]');
  if (!group || !page || !results || !quoteSkeleton) return undefined;
  return {
    root,
    group,
    toggles: [...group.querySelectorAll<HTMLButtonElement>('button[data-subject]')],
    count: root.querySelector<HTMLElement>('[data-quote-count]'),
    page,
    results,
    pagination: root.querySelector<HTMLElement>('[data-quote-pagination]'),
    quoteSkeleton,
    personSkeleton: root.querySelector<HTMLTemplateElement>('[data-person-skeleton] template'),
  };
}

const personTemplate = (root: HTMLElement, slug: string): HTMLTemplateElement | null =>
  root.querySelector<HTMLTemplateElement>(`template[data-person-template="${CSS.escape(slug)}"]`);

function revealPeople(root: HTMLElement, scope: ParentNode): void {
  scope.querySelectorAll<HTMLButtonElement>('button[data-person]').forEach((button) => {
    if (!button.dataset.person || !personTemplate(root, button.dataset.person)) return;
    button.hidden = false;
    button.nextElementSibling?.remove();
  });
}

function bindPeople(root: HTMLElement): void {
  const sheet = root.querySelector<HTMLElement & { open: boolean }>('lu-sheet');
  if (!sheet) return;
  root.addEventListener('click', (event) => {
    const button = (event.target as Element | null)?.closest<HTMLButtonElement>('button[data-person]');
    const template = button?.dataset.person ? personTemplate(root, button.dataset.person) : null;
    if (!template) return;
    sheet.setAttribute('heading', template.dataset.name ?? '');
    sheet.replaceChildren(template.content.cloneNode(true));
    sheet.open = true;
  });
  revealPeople(root, root.querySelector('[data-quote-page]') ?? root);
}

function subjectFromUrl(parts: Parts): string {
  const wanted = new URLSearchParams(location.search).get(SUBJECT_PARAM) ?? ALL;
  return parts.toggles.some((toggle) => toggle.dataset.subject === wanted) ? wanted : ALL;
}

function urlWithSubject(subject: string): string {
  const url = new URL(location.href);
  if (subject === ALL) url.searchParams.delete(SUBJECT_PARAM);
  else url.searchParams.set(SUBJECT_PARAM, subject);
  return `${url.pathname}${url.search}${url.hash}`;
}

function bindFilter(parts: Parts): void {
  const { root, toggles, count, page, results, pagination } = parts;
  const source = root.dataset.quoteSource;
  const total = Number(root.dataset.total ?? page.children.length);
  let collection: Promise<QuoteCollection> | undefined;
  let shown = ALL;

  const load = (): Promise<QuoteCollection> => {
    if (!collection) {
      collection = fetch(source ?? '').then((response) => {
        if (!response.ok) throw new Error(`${response.status} ${response.url}`);
        return response.json() as Promise<QuoteCollection>;
      });
      collection.catch(() => {
        collection = undefined;
      });
    }
    return collection;
  };

  const press = (subject: string): void => {
    toggles.forEach((toggle) => toggle.setAttribute('aria-pressed', String(toggle.dataset.subject === subject)));
    if (subject === ALL) delete root.dataset.langCarryValue;
    else root.dataset.langCarryValue = subject;
  };

  const showPage = (): void => {
    shown = ALL;
    press(ALL);
    page.hidden = false;
    results.hidden = true;
    results.replaceChildren();
    if (pagination) pagination.hidden = false;
    if (count) count.textContent = quoteCountLabel(total, pageLang());
  };

  const ensurePeople = (data: QuoteCollection, slugs: string[]): void => {
    if (!parts.personSkeleton) return;
    slugs.forEach((slug) => {
      const person = data.people[slug];
      if (!person || personTemplate(root, slug) || !parts.personSkeleton) return;
      root.append(renderPersonTemplate(parts.personSkeleton, slug, person, data, (n) => quoteCountLabel(n, pageLang())));
    });
  };

  const showSubject = async (subject: string): Promise<void> => {
    shown = subject;
    press(subject);
    let data: QuoteCollection;
    try {
      data = await load();
    } catch {
      if (shown === subject) showPage();
      return;
    }
    if (shown !== subject) return;
    const matching = data.quotes.filter((entry) => entry.subjects.includes(subject));
    ensurePeople(data, matching.flatMap((entry) => (entry.author ? [entry.author] : [])));
    results.replaceChildren(...matching.flatMap((entry) => renderQuoteItem(parts.quoteSkeleton, entry, data) ?? []));
    revealPeople(root, results);
    page.hidden = true;
    if (pagination) pagination.hidden = true;
    results.hidden = false;
    if (count) count.textContent = quoteCountLabel(matching.length, pageLang());
  };

  const show = (subject: string): void => {
    if (subject === ALL) showPage();
    else void showSubject(subject);
  };

  toggles.forEach((toggle) =>
    toggle.addEventListener('click', () => {
      const subject = toggle.getAttribute('aria-pressed') === 'true' ? ALL : (toggle.dataset.subject ?? ALL);
      if (subject === shown) return;
      history.pushState(history.state, '', urlWithSubject(subject));
      show(subject);
    }),
  );
  window.addEventListener('popstate', () => show(subjectFromUrl(parts)));

  parts.group.hidden = false;
  const initial = subjectFromUrl(parts);
  if (initial !== ALL) show(initial);
}

export function bindQuoteBrowser(): void {
  document.querySelectorAll<HTMLElement>('[data-quote-browser]').forEach((root) => {
    bindPeople(root);
    const parts = findParts(root);
    if (parts) bindFilter(parts);
  });
}
