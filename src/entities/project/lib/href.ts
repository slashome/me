import type { Project } from '../model/project';

export const projectHref = (project: Project): string => `/projects/${project.slug}/`;

export const repoLabel = (url: string): string => url.replace(/^https?:\/\//, '').replace(/\/$/, '');
