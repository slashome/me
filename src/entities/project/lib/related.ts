import type { Project } from '../model/project';

const sharedTags = (a: Project, b: Project): number => a.tags.text.filter((tag) => b.tags.text.includes(tag)).length;

export function relatedProjects(project: Project, all: Project[], limit = 3): Project[] {
  return all
    .filter((other) => other.slug !== project.slug)
    .map((other) => ({ other, score: sharedTags(project, other) }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ other }) => other);
}
