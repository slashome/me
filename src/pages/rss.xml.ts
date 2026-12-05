import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { postHref, posts } from '../entities/post';
import { OWNER_NAME, SITE_NAME } from '../shared/config';

export const GET: APIRoute = async (context) =>
  rss({
    title: SITE_NAME,
    description: `Notes et articles de ${OWNER_NAME}.`,
    site: context.site!,
    trailingSlash: true,
    items: (await posts()).map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      link: postHref(post),
      categories: post.data.tags,
    })),
    customData: '<language>fr-fr</language>',
  });
