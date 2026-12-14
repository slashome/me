import { localizePath, type Lang } from '../../../shared/lib/i18n';
import type { Project } from '../model/project';

export const projectHref = (project: Project, lang: Lang): string => localizePath(`/projects/${project.slug}/`, lang);

export const repoLabel = (url: string): string => url.replace(/^https?:\/\//, '').replace(/\/$/, '');
