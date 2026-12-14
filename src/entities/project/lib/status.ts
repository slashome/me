import { t, type Lang } from '../../../shared/lib/i18n';
import type { ProjectStatus } from '../model/project';

export const statusLabel = (status: ProjectStatus, lang: Lang): string => t(lang, `project.status.${status}`);
