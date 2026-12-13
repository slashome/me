import { t, type Lang } from '../../../shared/lib/i18n';
import { SKILL_LEVELS, type SkillLevel } from '../model/profile';

export const levelLabel = (level: SkillLevel, lang: Lang): string => t(lang, `level.${level}`);

export const levelLabels = (lang: Lang): string[] => SKILL_LEVELS.map((level) => levelLabel(level, lang));

export const levelIndex = (level: SkillLevel): number => SKILL_LEVELS.indexOf(level);

export const levelDescriber =
  (lang: Lang) =>
  (level: string, position: number, total: number): string =>
    t(lang, 'level.describe')(level, position, total);
