import { readOptionalKeyed } from '../../../shared/lib/content';

export const SKILL_LEVELS = ['decouverte', 'pratique', 'aisance', 'maitrise'] as const;

export type SkillLevel = (typeof SKILL_LEVELS)[number];

interface Visibility {
  draft?: boolean;
  private?: boolean;
}

export interface SkillRecord extends Visibility {
  name: string;
  level: SkillLevel;
  note?: string;
}

export interface LearningRecord extends Visibility {
  name: string;
  note?: string;
}

export interface GoalRecord extends Visibility {
  name: string;
  note?: string;
}

export type Skill = Omit<SkillRecord, keyof Visibility> & { slug: string };
export type Learning = Omit<LearningRecord, keyof Visibility> & { slug: string };
export type Goal = Omit<GoalRecord, keyof Visibility> & { slug: string };

export const PROFILE_FILES = {
  skills: 'skills.json',
  learning: 'learning.json',
  goals: 'goals.json',
} as const;

function visible<T extends Visibility & { slug: string }>(records: T[]): Omit<T, keyof Visibility>[] {
  return records.filter((r) => !r.draft && !r.private).map(({ draft, private: hidden, ...rest }) => rest);
}

export const skills = (): Skill[] =>
  visible(readOptionalKeyed<SkillRecord>(PROFILE_FILES.skills)).filter((s) => SKILL_LEVELS.includes(s.level));

export const learning = (): Learning[] => visible(readOptionalKeyed<LearningRecord>(PROFILE_FILES.learning));

export const goals = (): Goal[] => visible(readOptionalKeyed<GoalRecord>(PROFILE_FILES.goals));
