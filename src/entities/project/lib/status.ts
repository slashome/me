import type { ProjectStatus } from '../model/project';

const STATUS_LABELS: Record<ProjectStatus, string> = {
  actif: 'actif',
  dormant: 'en sommeil',
  archive: 'archivé',
};

export const statusLabel = (status: ProjectStatus): string => STATUS_LABELS[status];
