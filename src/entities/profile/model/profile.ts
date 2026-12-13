import { getCollection } from 'astro:content';
import { SKILL_LEVELS } from '../../../shared/lib/content';

export { SKILL_LEVELS };

export type SkillLevel = (typeof SKILL_LEVELS)[number];

interface Visibility {
  draft?: boolean;
  private?: boolean;
}

export interface Skill {
  slug: string;
  name: string;
  level: SkillLevel;
  note?: string;
}

export interface Learning {
  slug: string;
  name: string;
  note?: string;
}

export type Goal = Learning;

const isPublic = ({ data }: { data: Visibility }): boolean => !data.draft && !data.private;

export const skills = async (): Promise<Skill[]> =>
  (await getCollection('skills', isPublic)).map(({ id, data: { name, level, note } }) => ({ slug: id, name, level, note }));

export const learning = async (): Promise<Learning[]> =>
  (await getCollection('learning', isPublic)).map(({ id, data: { name, note } }) => ({ slug: id, name, note }));

export const goals = async (): Promise<Goal[]> =>
  (await getCollection('goals', isPublic)).map(({ id, data: { name, note } }) => ({ slug: id, name, note }));
