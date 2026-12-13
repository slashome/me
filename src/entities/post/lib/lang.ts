import { DEFAULT_LANG, localize, localizePath, type Lang, type Localized } from '../../../shared/lib/i18n';
import { postHref, type Post } from '../model/post';

export const POST_LANG = DEFAULT_LANG;

export const localizedPostHref = (post: Post, lang: Lang): string => localizePath(postHref(post), lang);

export const postText = (text: string, lang: Lang): Localized => localize({ text, lang: POST_LANG, translations: {} }, lang);
