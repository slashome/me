import type { Person } from '../../../entities/person';
import type { Quote } from '../../../entities/quote';
import { LOCALES, type Lang, type Localized, type Translatable } from '../../../shared/lib/i18n';

const translatedBlank = (lang: Lang): Translatable => ({
  text: '',
  lang: LOCALES.find((other) => other !== lang) ?? lang,
  translations: { [lang]: '' },
});

export const skeletonQuote = (lang: Lang): Quote => ({
  slug: '',
  kind: 'citation',
  title: translatedBlank(lang),
  text: translatedBlank(lang),
  author: '',
  people: [],
  concepts: [],
  attribution: 'disputed',
});

export const skeletonPerson = (lang: Lang): Person => ({
  slug: '',
  name: '',
  bio: translatedBlank(lang),
  nicknames: [],
});

export const skeletonSubject = (lang: Lang): Localized => ({ text: '', lang, translated: false });
