import { readFileSync } from 'node:fs';

interface StoredEntry {
  id: string;
  filePath?: string;
}

export function inFileOrder<T extends StoredEntry>(entries: T[]): T[] {
  const path = entries[0]?.filePath;
  if (!path) return entries;
  const rank = new Map(Object.keys(JSON.parse(readFileSync(path, 'utf-8')) as object).map((id, index) => [id, index]));
  return [...entries].sort((a, b) => (rank.get(a.id) ?? 0) - (rank.get(b.id) ?? 0));
}
