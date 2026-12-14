import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import {
  conceptRefs,
  credits,
  editorialTranslation,
  isoDate,
  language,
  link,
  noTranslationInOriginal,
  partialDate,
  SKILL_LEVELS,
  translations,
  visibility,
} from './shared/lib/content/schema';

const withoutExtension = ({ entry }: { entry: string }): string => entry.replace(/\.[^./]+$/, '');

const items = (name: string) => glob({ base: `./src/content/${name}`, pattern: '*.json', generateId: withoutExtension });

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    description: z.string(),
    lang: language.default('fr').describe('Language the post is written in.'),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

const postTranslations = defineCollection({
  loader: glob({ base: './src/content/blog-translations', pattern: '**/*.md' }),
  schema: z.strictObject({
    translationOf: reference('blog').describe('The post this file translates.'),
    lang: language.describe('Language of this translation. Never the language of the original post.'),
    title: z.string().min(1),
    description: z.string().min(1),
    tags: z.array(z.string().min(1)).default([]),
    ...editorialTranslation,
  }),
});

const people = defineCollection({
  loader: items('people'),
  schema: z
    .strictObject({
      kind: z
        .enum(['person', 'group', 'organization', 'character', 'software'])
        .describe('`software` credits a program, such as a translation by Claude; it is never listed on the site.'),
      name: z.string().min(1),
      sortName: z.string().optional().describe('"Last, First" for people; leave out for a mononym or a non-person.'),
      lang: language.optional().describe('Language of `bio`. Required when there is a bio.'),
      bio: z.string().optional(),
      translations: translations({ bio: z.string().min(1), ...editorialTranslation }),
      born: partialDate.optional(),
      died: partialDate.optional(),
      gender: z.enum(['f', 'm', 'other']).optional().describe('Used to render gendered role labels. Never rendered as such.'),
      wikidata: z.string().regex(/^Q\d+$/).optional(),
      links: z.array(link).optional(),
      nicknames: z
        .array(
          z
            .strictObject({
              text: z.string().min(1),
              lang: language.optional(),
              note: z.string().optional(),
              translations: translations({ text: z.string().min(1), ...editorialTranslation }),
            })
            .superRefine(noTranslationInOriginal),
        )
        .optional(),
    })
    .superRefine((person, ctx) => {
      noTranslationInOriginal(person, ctx);
      if (person.bio && !person.lang) ctx.addIssue({ code: 'custom', path: ['lang'], message: 'a bio needs its language in `lang`' });
      if (person.born && person.died && person.died < person.born) {
        ctx.addIssue({ code: 'custom', path: ['died'], message: '`died` is before `born`' });
      }
    }),
});

const concepts = defineCollection({
  loader: items('concepts'),
  schema: z
    .strictObject({
      name: z.string().min(1),
      lang: language,
      translations: translations({ name: z.string().min(1), ...editorialTranslation }),
    })
    .superRefine(noTranslationInOriginal),
});

const quotes = defineCollection({
  loader: items('quotes'),
  schema: z
    .strictObject({
      title: z.string().min(1).describe('Incipit of the text. Not rendered today.'),
      lang: language,
      text: z.string().min(1),
      translations: translations({ title: z.string().min(1).optional(), text: z.string().min(1), ...editorialTranslation }),
      credits,
      concepts: conceptRefs,
      context: z.string().optional().describe('Editorial research on the quote. Never rendered.'),
      attribution: z
        .enum(['misattributed', 'disputed', 'altered'])
        .optional()
        .describe('Set when the attribution in `credits` is known to be doubtful.'),
      sources: z.array(link).optional().describe('Where the text and its attribution were checked. Never rendered.'),
      link: z.url({ protocol: /^https?$/ }).optional(),
      published: partialDate.optional(),
      added: isoDate,
      ...visibility,
    })
    .superRefine(noTranslationInOriginal),
});

const aphorisms = defineCollection({
  loader: items('aphorisms'),
  schema: z
    .strictObject({
      title: z.string().min(1),
      lang: language,
      text: z.string().min(1),
      translations: translations({ title: z.string().min(1).optional(), text: z.string().min(1), ...editorialTranslation }),
      concepts: conceptRefs,
      context: z.string().optional().describe('Private note on the aphorism. Never rendered.'),
      published: isoDate,
      written: partialDate.optional(),
      ...visibility,
    })
    .superRefine(noTranslationInOriginal),
});

const books = defineCollection({
  loader: items('books'),
  schema: z
    .strictObject({
      title: z.string().min(1),
      lang: language.describe('Language of `title`.'),
      translations: translations({ title: z.string().min(1), ...editorialTranslation }),
      credits,
      concepts: conceptRefs,
      shelf: z.enum(['wanted', 'unread', 'reading', 'read']).optional(),
      pinned: z.boolean().optional(),
      published: partialDate.optional().describe('Left out for a date before the common era: a partial ISO date cannot express it.'),
      context: z.string().optional().describe('Editorial note on the edition. Never rendered.'),
      added: isoDate,
      ...visibility,
    })
    .superRefine(noTranslationInOriginal),
});

const projects = defineCollection({
  loader: items('projects'),
  schema: z
    .strictObject({
      name: z.string().min(1),
      lang: language.describe('Language of `description` and `tags`.'),
      description: z.string().min(1),
      translations: translations({ description: z.string().min(1), tags: z.array(z.string().min(1)).optional(), ...editorialTranslation }),
      status: z.enum(['actif', 'dormant', 'archive']),
      kind: z.string().optional(),
      repo: z.url({ protocol: /^https?$/ }).optional().describe('Only for a public repository.'),
      links: z.array(link).optional(),
      tags: z.array(z.string().min(1)).optional(),
      language: z.string().optional().describe('Main programming language.'),
      featured: z.boolean().optional(),
    })
    .superRefine(noTranslationInOriginal),
});

const profileEntry = z.strictObject({
  name: z.string().min(1),
  lang: language,
  note: z.string().optional(),
  translations: translations({ name: z.string().min(1), note: z.string().min(1).optional(), ...editorialTranslation }),
  ...visibility,
});

const skills = defineCollection({
  loader: items('skills'),
  schema: profileEntry.extend({ level: z.enum(SKILL_LEVELS) }).superRefine(noTranslationInOriginal),
});

const learning = defineCollection({ loader: items('learning'), schema: profileEntry.superRefine(noTranslationInOriginal) });

const goals = defineCollection({ loader: items('goals'), schema: profileEntry.superRefine(noTranslationInOriginal) });

export const collections = { blog, postTranslations, people, concepts, quotes, aphorisms, books, projects, skills, learning, goals };
