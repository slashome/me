import { getCollection, type CollectionEntry } from 'astro:content';
import { isLanguage } from '../../../shared/lib/content';
import { LOCALES, translatable, type Translatable } from '../../../shared/lib/i18n';

export type PostContent = CollectionEntry<'blog'>;

export interface Post {
  id: string;
  date: Date;
  title: Translatable;
  description: Translatable;
  tags: Translatable<string[]>;
  content: Translatable<PostContent>;
}

interface Version {
  folder: string;
  slug: string;
  date: Date;
  lang: string;
  entry: PostContent;
}

const POST_FILE = /^((\d{4}-\d{2}-\d{2})-([a-z0-9]+(?:-[a-z0-9]+)*))\/([a-z]+)$/;

function parse(entry: PostContent): Version {
  const match = POST_FILE.exec(entry.id);
  const [, folder = '', day = '', slug = '', lang = ''] = match ?? [];
  const date = new Date(`${day}T00:00:00Z`);
  if (!match || !isLanguage(lang) || Number.isNaN(date.valueOf()) || date.toISOString().slice(0, 10) !== day) {
    throw new Error(`src/content/blog/${entry.id}.md: expected src/content/blog/<YYYY-MM-DD>-<slug>/<language>.md`);
  }
  return { folder, slug, date, lang, entry };
}

const preference = (lang: string): number => {
  const index = LOCALES.findIndex((locale) => locale === lang);
  return index === -1 ? LOCALES.length : index;
};

function toPost(versions: Version[]): Post {
  const [main, ...others] = [...versions].sort((a, b) => preference(a.lang) - preference(b.lang) || a.lang.localeCompare(b.lang));
  const byLang = Object.fromEntries(others.map((version) => [version.lang, version.entry]));
  const field = <T>(read: (entry: PostContent) => T): Translatable<T> => translatable(read(main.entry), main.lang, byLang, read);
  return {
    id: main.slug,
    date: main.date,
    title: field((entry) => entry.data.title),
    description: field((entry) => entry.data.description),
    tags: field((entry) => entry.data.tags),
    content: field((entry) => entry),
  };
}

function byFolder(versions: Version[]): Version[][] {
  const folders = new Map<string, Version[]>();
  for (const version of versions) folders.set(version.folder, [...(folders.get(version.folder) ?? []), version]);
  const slugs = new Map<string, string>();
  for (const [folder, [{ slug }]] of folders) {
    const other = slugs.get(slug);
    if (other) throw new Error(`src/content/blog/${folder}: the slug "${slug}" is already used by ${other}`);
    slugs.set(slug, folder);
  }
  return [...folders.values()];
}

export async function posts(): Promise<Post[]> {
  return byFolder((await getCollection('blog')).map(parse))
    .map((versions) => versions.filter(({ entry }) => !entry.data.draft))
    .filter((versions) => versions.length > 0)
    .map(toPost)
    .sort((a, b) => b.date.valueOf() - a.date.valueOf() || a.id.localeCompare(b.id));
}

export const postHref = (post: Post): string => `/blog/${post.id}/`;
