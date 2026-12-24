# 0005 — Serve the site in French, English and Spanish with prefixed URLs

- **Status**: Accepted; post storage superseded by [0006](./0006-store-content-as-one-file-per-item.md), display rule superseded by [0007](./0007-show-the-source-language-only-on-quotes-and-book-titles.md)
- **Date**: 2026-12-14
- **Note (2026-12-24)**: aphorisms, mentioned below among the translatable
  entities, were removed from the site; the owner's aphorisms moved to his
  private manifesto material.

## Context

The site was written in French only: labels sat inline in pages, widgets and
entity helpers, dates were formatted with `fr-FR`, and `<html lang="fr">` was
hard-coded. The owner wants the site readable in French, English and Spanish,
and the content (quotes, books, projects, bios) is itself written in many
languages: a quote can be in Latin with a French translation, a project
description in French with none.

The site is static, served by GitHub Pages: no server can read
`Accept-Language`, and every URL must exist as a file.

## Decision

**Every page lives under a language prefix: `/fr/…`, `/en/…`, `/es/…`.** French
is the default language but gets a prefix like the others, so no language owns
the bare paths. Slugs stay in English (`/en/culture/quotes/`,
`/fr/projects/ariane/`).

- **Routing**: one dynamic `src/pages/[lang]/` tree whose `getStaticPaths`
  emits the three languages, rather than three copied folders. Astro's `i18n`
  config declares the locales with `prefixDefaultLocale: true` and
  `redirectToDefaultLocale: false`, so the root stays our own page.
- **Root `/`**: an inline script sends the visitor to the stored choice, else
  the first of `navigator.languages` the site speaks, else French. Without
  JavaScript, the page shows a visible link to each language, and every page
  declares its three `hreflang` alternates, an `x-default` and a canonical.
- **UI labels**: one dictionary per language in `shared/lib/i18n/messages`.
  English and Spanish are typed against the French one, so a missing or extra
  key fails `astro check`. A label with a number is a function using
  `Intl.PluralRules`; dates use `Intl.DateTimeFormat` and language names
  `Intl.DisplayNames`, in the page's language. Labels are labels only: no
  sentence is invented to fill a page.
- **Language switcher**: in the header actions, one link per language to the
  same page in that language, with `lang`, `hreflang` and `aria-current`. A
  click stores the choice in `localStorage` (guarded by `try/catch`) for the
  root redirect.
- **RSS**: a single feed, `/rss.xml`, in French, linking to `/fr/blog/…`. The
  site's own feed language is French; three feeds would mostly repeat the same
  items under three channel titles.
- **Posts** (superseded by ADR 0006): a post keeps its original in `src/content/blog/<slug>.md`, with its
  language in `lang` (French when left out). Each translation is a file of the
  `postTranslations` collection, `src/content/blog-translations/<lang>/<slug>.md`,
  whose frontmatter names the original (`translationOf`), its `lang`, the
  translated `title`, `description` and `tags`, and the editorial fields of
  ADR 0004 (`translatedBy`, `translatorNote`, `source`). A whole Markdown body
  cannot sit in a JSON table, and a second file per language keeps each version
  readable and diffable on its own. The post loader joins them into one
  translatable post and fails the build on a translation into the original
  language or a second translation into the same language.

### Display rule for translated content

> Superseded by ADR 0007: only quotes and book titles show their source.

Each translatable text has its original language (`lang`) and translations keyed
by language. `localize(field, siteLang)` in `shared/lib/i18n` returns the text to
show, its language and the source language:

1. The site language is the original → the original, no mention.
2. A translation exists for the site language → the translation, with a visible
   mention of the source language in the site language ("Traduit de l'anglais",
   "Translated from French", "Traducido del latín").
3. No translation → the original, with its language name ("En latin", "In
   French") and its own `lang` attribute on the element.

`shared/ui/source-language` renders the mention. Short labels taken from the
data (tags, concept names, book titles) get the right `lang` attribute but no
mention: a translated book title is the title of an edition, not a sentence
rewritten for the page.

## Consequences

- Every former URL (`/projects/`, `/culture/quotes/`…) now lives under a
  prefix; the bare paths no longer exist.
- Adding a language means one dictionary, one entry in `LOCALES` and in the
  Astro config; the type check lists every label to translate.
- UI and content translations are written by the agent and published without
  review, by the owner's choice. Every content translation it writes is
  credited with `translatedBy: claude` (ADR 0004), never rendered.
- Every entity exposes its translatable fields with their language and their
  translations, and every page renders them through the rule: quotes,
  aphorisms, posts, projects, books, people's bios, concepts and profile
  entries.
