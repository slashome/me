import type { APIRoute } from 'astro';
import { concepts } from '../../../../entities/concept';
import { people } from '../../../../entities/person';
import { quotes } from '../../../../entities/quote';
import { getLangFromUrl, langParams } from '../../../../shared/lib/i18n';
import { buildQuoteCollection } from '../../../../widgets/quote-browser';

export const getStaticPaths = langParams;

export const GET: APIRoute = async ({ url }) => {
  const lang = getLangFromUrl(url);
  return Response.json(buildQuoteCollection(await quotes(lang), await people(), await concepts(), lang));
};
