import { readFileSync, existsSync } from 'node:fs';

const ROOT = 'content/data';

type Keyed<T> = T & { slug: string };

function parse<T>(path: string): Keyed<T>[] {
  const { _comment, ...rest } = JSON.parse(readFileSync(path, 'utf-8')) as Record<string, T>;
  return Object.entries(rest).map(([slug, value]) => ({ ...value, slug }));
}

export function readKeyed<T>(file: string): Keyed<T>[] {
  const path = `${ROOT}/${file}`;
  if (!existsSync(path)) {
    throw new Error(`Contenu absent : ${path}. Lance \`pnpm run content\` pour cloner slashome/_me.`);
  }
  return parse<T>(path);
}

export function readOptionalKeyed<T>(file: string): Keyed<T>[] {
  const path = `${ROOT}/${file}`;
  return existsSync(path) ? parse<T>(path) : [];
}
