import { getCollection } from 'astro:content';

const DATA_COLLECTIONS = ['people', 'concepts', 'quotes', 'aphorisms', 'books', 'projects', 'skills', 'learning', 'goals'] as const;

const REFERENCING_COLLECTIONS = [...DATA_COLLECTIONS, 'blog', 'postTranslations'] as const;

const SLUGGED = new Set<string>(DATA_COLLECTIONS);

const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;

interface Reference {
  id: string;
  collection: string;
}

function isReference(value: unknown): value is Reference {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return false;
  const keys = Object.keys(value);
  return keys.length === 2 && typeof (value as Reference).id === 'string' && typeof (value as Reference).collection === 'string';
}

function* referencesIn(value: unknown, path: string): Generator<[string, Reference]> {
  if (isReference(value)) {
    yield [path, value];
  } else if (Array.isArray(value)) {
    for (const [index, item] of value.entries()) yield* referencesIn(item, `${path}[${index}]`);
  } else if (typeof value === 'object' && value !== null) {
    for (const [key, item] of Object.entries(value)) yield* referencesIn(item, `${path}.${key}`);
  }
}

async function findProblems(): Promise<string[]> {
  const tables = await Promise.all(
    REFERENCING_COLLECTIONS.map(async (name) => ({ name, entries: (await getCollection(name)) as { id: string; data: unknown }[] })),
  );
  const ids = new Map(tables.map(({ name, entries }) => [name as string, new Set(entries.map((entry) => entry.id))]));
  return tables.flatMap(({ name, entries }) =>
    entries.flatMap(({ id, data }) => [
      ...(!SLUGGED.has(name) || SLUG.test(id) ? [] : [`${name}/${id}: the id is not a slug (lowercase, digits, dashes)`]),
      ...[...referencesIn(data, '')]
        .filter(([, ref]) => !ids.get(ref.collection)?.has(ref.id))
        .map(([path, ref]) => `${name}/${id}${path}: no ${ref.collection} entry "${ref.id}"`),
    ]),
  );
}

async function check(): Promise<void> {
  const problems = await findProblems();
  if (problems.length > 0) {
    throw new Error(`Content has ${problems.length} broken reference(s):\n${problems.join('\n')}`);
  }
}

let pending: Promise<void> | undefined;

export function assertContentIntegrity(): Promise<void> {
  pending ??= check();
  return pending;
}
