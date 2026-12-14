export interface PluralForms {
  one: string;
  other: string;
}

export const plural = (lang: string, count: number, forms: PluralForms): string =>
  new Intl.PluralRules(lang).select(count) === 'one' ? forms.one : forms.other;
