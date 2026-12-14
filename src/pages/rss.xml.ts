import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { localizedPostHref, posts } from '../entities/post';
import { OWNER_NAME, SITE_NAME } from '../shared/config';
import { DEFAULT_LANG, localize, t } from '../shared/lib/i18n';

const FEED_LANG = DEFAULT_LANG;

export const GET: APIRoute = async (context) =>
  rss({
    title: SITE_NAME,
    description: `${OWNER_NAME} — ${t(FEED_LANG, 'site.tagline')}`,
    site: context.site!,
    trailingSlash: true,
    items: (await posts()).map((post) => ({
      title: localize(post.title, FEED_LANG).text,
      description: localize(post.description, FEED_LANG).text,
      pubDate: post.date,
      link: localizedPostHref(post, FEED_LANG),
      categories: localize(post.tags, FEED_LANG).text,
    })),
    customData: `<language>${FEED_LANG}</language>`,
  });
