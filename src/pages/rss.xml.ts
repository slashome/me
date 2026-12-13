import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { localizedPostHref, POST_LANG, posts } from '../entities/post';
import { OWNER_NAME, SITE_NAME } from '../shared/config';
import { t } from '../shared/lib/i18n';

export const GET: APIRoute = async (context) =>
  rss({
    title: SITE_NAME,
    description: `${OWNER_NAME} — ${t(POST_LANG, 'site.tagline')}`,
    site: context.site!,
    trailingSlash: true,
    items: (await posts()).map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      link: localizedPostHref(post, POST_LANG),
      categories: post.data.tags,
    })),
    customData: `<language>${POST_LANG}</language>`,
  });
