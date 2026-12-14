import { reference } from 'astro:content';
import { z } from 'astro/zod';

export const LANGUAGES = ['fr', 'en', 'th', 'grc', 'la', 'ar', 'ja', 'de', 'es', 'it'] as const;

export const isLanguage = (value: string): value is (typeof LANGUAGES)[number] => LANGUAGES.some((code) => code === value);

export const language = z
  .enum(LANGUAGES)
  .describe('BCP 47 code of the language the text is written in. Closed list: add a language here when a text arrives in it.');

export const partialDate = z
  .string()
  .regex(/^\d{4}(-\d{2}(-\d{2})?)?$/, 'expected a partial ISO date: YYYY, YYYY-MM or YYYY-MM-DD');

export const isoDate = z.iso.date();

export const link = z.strictObject({
  label: z.string().min(1),
  url: z.url({ protocol: /^https?$/ }),
});

export const visibility = {
  draft: z.boolean().optional().describe('Kept in the data, never built.'),
  private: z.boolean().optional().describe('Kept in the data, never built.'),
};

export const editorialTranslation = {
  translatorNote: z.string().optional().describe('Editorial note on the translation. Never rendered.'),
  translatedBy: reference('people').optional().describe('Who translated the text. Never rendered.'),
  source: link.optional().describe('Where the translation comes from. Never rendered.'),
};

export function translations<T extends z.ZodRawShape>(shape: T) {
  return z
    .partialRecord(language, z.strictObject(shape))
    .optional()
    .describe('Translations of the translatable fields, keyed by language. Never the original language.');
}

export function noTranslationInOriginal(
  entry: { lang?: string; translations?: Partial<Record<string, unknown>> },
  ctx: z.RefinementCtx,
): void {
  if (entry.lang && entry.translations?.[entry.lang]) {
    ctx.addIssue({ code: 'custom', path: ['translations', entry.lang], message: `translation in the original language (${entry.lang})` });
  }
  if (entry.translations && Object.keys(entry.translations).length > 0 && !entry.lang) {
    ctx.addIssue({ code: 'custom', path: ['lang'], message: 'translations need the original language in `lang`' });
  }
}

export const SKILL_LEVELS = ['decouverte', 'pratique', 'aisance', 'maitrise'] as const;

export const CREDIT_ROLES = [
  'author',
  'translator',
  'editor',
  'director',
  'performer',
  'speaker',
  'composer',
  'interviewee',
  'interviewer',
  'publisher',
  'subject',
] as const;

export const credits = z
  .array(
    z.strictObject({
      agent: reference('people'),
      roles: z.array(z.enum(CREDIT_ROLES)).min(1),
      note: z.string().optional(),
    }),
  )
  .superRefine((list, ctx) => {
    const seen = new Set<string>();
    list.forEach((credit, index) => {
      if (seen.has(credit.agent.id)) {
        ctx.addIssue({ code: 'custom', path: [index, 'agent'], message: `${credit.agent.id} is credited twice: merge the roles into one credit` });
      }
      seen.add(credit.agent.id);
      if (new Set(credit.roles).size !== credit.roles.length) {
        ctx.addIssue({ code: 'custom', path: [index, 'roles'], message: 'duplicate role' });
      }
    });
  })
  .describe('Who made the item, each person once, with every role they hold.');

export const conceptRefs = z
  .array(reference('concepts'))
  .refine((list) => new Set(list.map((ref) => ref.id)).size === list.length, 'duplicate concept')
  .optional();
