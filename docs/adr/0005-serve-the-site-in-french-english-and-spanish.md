# 0005 — Serve the site in French, English and Spanish with prefixed URLs

- **Status**: Accepted
- **Date**: 2026-12-14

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
- **RSS**: a single feed, `/rss.xml`, in French, linking to `/fr/blog/…`. Posts
  are written in French and have no translation; three feeds would carry the
  same French items under three channel titles.

### Display rule for translated content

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
data (tags, concept names) get the right `lang` attribute but no mention.

## Consequences

- Every former URL (`/projects/`, `/culture/quotes/`…) now lives under a
  prefix; the bare paths no longer exist.
- Adding a language means one dictionary, one entry in `LOCALES` and in the
  Astro config; the type check lists every label to translate.
- UI translations are written by the agent and published without review, by
  the owner's choice.
- Quotes and aphorisms are wired through the rule from the translation the
  quote entity already exposes. Projects, books, people and concepts keep
  showing their original text until their entities expose `lang` and
  `translations` from the content tables.
