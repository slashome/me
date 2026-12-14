import { SKILL_LEVELS, type SkillLevel } from '../model/profile';

export const LEVEL_LABELS: Record<SkillLevel, string> = {
  decouverte: 'Découverte',
  pratique: 'Pratique',
  aisance: 'Aisance',
  maitrise: 'Maîtrise',
};

export const levelLabels = (): string[] => SKILL_LEVELS.map((level) => LEVEL_LABELS[level]);

export const levelIndex = (level: SkillLevel): number => SKILL_LEVELS.indexOf(level);

export const describeLevel = (level: string, position: number, total: number): string =>
  `Niveau : ${level}, ${position} sur ${total}`;
