import { getCollection } from 'astro:content';
import { SKILL_LEVELS } from '../../../shared/lib/content';
import { translatable, type Translatable } from '../../../shared/lib/i18n';

export { SKILL_LEVELS };

export type SkillLevel = (typeof SKILL_LEVELS)[number];

interface Visibility {
  draft?: boolean;
  private?: boolean;
}

interface ProfileText {
  name: string;
  note?: string;
}

interface ProfileData extends ProfileText, Visibility {
  lang: string;
  translations?: Partial<Record<string, Partial<ProfileText>>>;
}

export interface Learning {
  slug: string;
  name: Translatable;
  note?: Translatable;
}

export interface Skill extends Learning {
  level: SkillLevel;
}

export type Goal = Learning;

const isPublic = ({ data }: { data: Visibility }): boolean => !data.draft && !data.private;

const bySlug = (a: { id: string }, b: { id: string }): number => a.id.localeCompare(b.id);

const entry = (slug: string, { name, note, lang, translations }: ProfileData): Learning => ({
  slug,
  name: translatable(name, lang, translations, (translation) => translation.name),
  note: note ? translatable(note, lang, translations, (translation) => translation.note) : undefined,
});

export const skills = async (): Promise<Skill[]> =>
  (await getCollection('skills', isPublic)).sort(bySlug).map(({ id, data }) => ({ ...entry(id, data), level: data.level }));

export const learning = async (): Promise<Learning[]> => (await getCollection('learning', isPublic)).sort(bySlug).map(({ id, data }) => entry(id, data));

export const goals = async (): Promise<Goal[]> => (await getCollection('goals', isPublic)).sort(bySlug).map(({ id, data }) => entry(id, data));
