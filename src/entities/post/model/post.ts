import { getCollection, type CollectionEntry } from 'astro:content';
import { translatable, type Translatable } from '../../../shared/lib/i18n';

export type PostContent = CollectionEntry<'blog'> | CollectionEntry<'postTranslations'>;

export interface Post {
  id: string;
  date: Date;
  title: Translatable;
  description: Translatable;
  tags: Translatable<string[]>;
  content: Translatable<PostContent>;
}

type Translation = CollectionEntry<'postTranslations'>;

function translationsOf(original: CollectionEntry<'blog'>, all: Translation[]): Record<string, Translation> {
  const own = all.filter((translation) => translation.data.translationOf.id === original.id);
  const byLang: Record<string, Translation> = {};
  for (const translation of own) {
    const { lang } = translation.data;
    if (lang === original.data.lang) throw new Error(`${translation.id}: translates ${original.id} into its own language (${lang})`);
    if (byLang[lang]) throw new Error(`${translation.id}: ${original.id} already has a translation into ${lang} (${byLang[lang].id})`);
    byLang[lang] = translation;
  }
  return byLang;
}

function toPost(original: CollectionEntry<'blog'>, all: Translation[]): Post {
  const translations = translationsOf(original, all);
  const { title, description, tags, lang, date } = original.data;
  return {
    id: original.id,
    date,
    title: translatable(title, lang, translations, (translation) => translation.data.title),
    description: translatable(description, lang, translations, (translation) => translation.data.description),
    tags: translatable(tags, lang, translations, (translation) => translation.data.tags),
    content: translatable<PostContent, Translation>(original, lang, translations, (translation) => translation),
  };
}

export async function posts(): Promise<Post[]> {
  const translations = await getCollection('postTranslations');
  return (await getCollection('blog', ({ data }) => !data.draft))
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf())
    .map((original) => toPost(original, translations));
}

export const postHref = (post: Post): string => `/blog/${post.id}/`;
