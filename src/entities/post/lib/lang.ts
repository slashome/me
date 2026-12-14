import { localizePath, type Lang } from '../../../shared/lib/i18n';
import { postHref, type Post } from '../model/post';

export const localizedPostHref = (post: Post, lang: Lang): string => localizePath(postHref(post), lang);
