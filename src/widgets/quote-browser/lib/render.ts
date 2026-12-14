import type { PersonEntry, QuoteCollection, QuoteEntry } from '../model/collection';

const setText = (element: Element | null, text: string, lang?: string): void => {
  if (!element) return;
  element.textContent = text;
  if (lang) element.setAttribute('lang', lang);
};

const fillOrRemove = (element: Element | null, text: string | undefined, lang?: string): void => {
  if (!element) return;
  if (text === undefined) element.remove();
  else setText(element, text, lang);
};

function fillAuthor(card: Element, author: { slug: string; name: string } | undefined): void {
  const cite = card.querySelector('.quote-browser__author');
  if (!cite) return;
  if (!author) {
    cite.remove();
    return;
  }
  const button = cite.querySelector<HTMLButtonElement>('button[data-person]');
  if (button) {
    button.dataset.person = author.slug;
    button.textContent = author.name;
  }
  setText(cite.querySelector('span'), author.name);
}

function fillSubjects(card: Element, entry: QuoteEntry, collection: QuoteCollection): void {
  const meta = card.querySelector('.quote-card__meta');
  const prototype = meta?.querySelector('.quote-browser__subject');
  if (!meta) return;
  const names = entry.subjects.flatMap((slug) => {
    const subject = collection.subjects[slug];
    return subject ? [subject] : [];
  });
  if (!prototype || names.length === 0) {
    meta.remove();
    return;
  }
  meta.replaceChildren(
    ...names.map((name) => {
      const span = prototype.cloneNode(true) as Element;
      setText(span, name.text, name.lang);
      return span;
    }),
  );
}

function fillCard(card: Element, entry: QuoteEntry, collection: QuoteCollection): void {
  setText(card.querySelector('.quote-card__text'), entry.original.text, entry.original.lang);
  fillOrRemove(card.querySelector('.quote-card__translation'), entry.translation?.text, entry.translation?.lang);
  fillOrRemove(card.querySelector('.quote-card__source'), entry.source);
  if (!entry.translation && !entry.source) card.querySelector('.quote-card__note')?.remove();

  const person = entry.author ? collection.people[entry.author] : undefined;
  fillAuthor(card, entry.author && person ? { slug: entry.author, name: person.name } : undefined);
  fillOrRemove(card.querySelector('.quote-card__caption .lu-badge'), entry.attribution);
  const caption = card.querySelector('.quote-card__caption');
  if (caption && caption.childElementCount === 0) caption.remove();

  fillSubjects(card, entry, collection);
}

export function renderQuoteItem(skeleton: HTMLTemplateElement, entry: QuoteEntry, collection: QuoteCollection): Element | undefined {
  const item = skeleton.content.firstElementChild?.cloneNode(true) as Element | undefined;
  if (item) fillCard(item, entry, collection);
  return item;
}

export function renderPersonTemplate(
  skeleton: HTMLTemplateElement,
  slug: string,
  person: PersonEntry,
  collection: QuoteCollection,
  countLabel: (count: number) => string,
): HTMLTemplateElement {
  const template = skeleton.cloneNode(true) as HTMLTemplateElement;
  template.dataset.personTemplate = slug;
  template.dataset.name = person.name;
  const content = template.content;

  if (person.bio) {
    setText(content.querySelector('.person-sheet__bio'), person.bio.text, person.bio.lang);
    fillOrRemove(content.querySelector('.source-language'), person.bio.source);
  } else {
    content.querySelector('.person-sheet__about')?.remove();
  }

  const quotes = person.quotes.flatMap((quoteSlug) => collection.quotes.filter((entry) => entry.slug === quoteSlug));
  setText(content.querySelector('.person-sheet__count'), countLabel(quotes.length));

  const list = content.querySelector('.person-sheet__list');
  const prototype = list?.firstElementChild;
  if (list && prototype) {
    list.replaceChildren(
      ...quotes.map((entry) => {
        const item = prototype.cloneNode(true) as Element;
        fillCard(item, entry, collection);
        return item;
      }),
    );
  }
  return template;
}
