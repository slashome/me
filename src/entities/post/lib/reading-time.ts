import { t, type Lang } from '../../../shared/lib/i18n';

const WORDS_PER_MINUTE = 220;

const MARKDOWN_NOISE = /```[\s\S]*?```|`[^`]*`|!?\[([^\]]*)\]\([^)]*\)|[#>*_~-]/g;

export function readingMinutes(markdown: string): number {
  const words = markdown.replace(MARKDOWN_NOISE, ' $1 ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

export const readingTimeLabel = (minutes: number, lang: Lang): string => t(lang, 'post.readingTime')(minutes);
