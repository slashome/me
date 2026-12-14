export { default as ProjectGrid } from './ui/ProjectGrid.astro';
export { default as ProjectCard } from './ui/ProjectCard.astro';
export { default as ProjectStatus } from './ui/ProjectStatus.astro';
export { projects } from './model/project';
export { statusLabel } from './lib/status';
export { relatedProjects } from './lib/related';
export { projectHref, repoLabel } from './lib/href';
export type { Project, ProjectLink, ProjectStatus as ProjectStatusValue } from './model/project';
