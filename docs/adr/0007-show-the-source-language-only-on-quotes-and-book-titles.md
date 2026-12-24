# 0007 — Show the source language only on quotes and book titles

- **Status**: Accepted
- **Date**: 2026-12-14
- **Supersedes**: the display rule of [0005](./0005-serve-the-site-in-french-english-and-spanish.md)
- **Note (2026-12-24)**: aphorisms, mentioned below alongside quotes, were
  removed from the site; the owner's aphorisms moved to his private
  manifesto material.

## Context

ADR 0005 applied one rule to every translatable text: show the site-language
version and say where it comes from ("Translated from French", "In Latin").
On a quote, the original wording is the object itself: the reader wants it,
and a translation is a help beside it. On a project description, a bio, a
concept, a profile note or a post, the text is the owner's own content: the
mention repeated "Translated from French" under every card of a page and said
nothing the reader needed.

## Decision

**Only quotes (including aphorisms) and book titles show their source; every
other text shows the site-language version and nothing more.**

- Quotes and aphorisms keep the display of ADR 0005: the original, large, with
  its `lang`; below it the translation into the site language, smaller; then
  "Translated from …", or "In …" when no translation exists.
- A book title shows the title in the site language and, when it differs, the
  original title beneath it, small, with its own `lang`. No mention: a
  translated title is the title of an edition.
- Projects, people's bios, concepts, profile entries and posts show the
  site-language version. Without one they show the text that exists, with its
  own `lang` attribute and no mention.
- `localize()` in `shared/lib/i18n` returns the text to show and its language
  only. `localizeWithSource()` also returns the original and whether the text
  shown is a translation; only the quote and book entities call it, and
  `sourceLanguageLabel()` builds the mention from it. The shared
  `source-language` component is removed.
- The editorial fields (`translatedBy`, `translatorNote`, `source`) stay in the
  data and are never rendered.

## Consequences

- The mention cannot reappear on another entity by accident: a component that
  only has `localize()` has no source to show.
- A reader of an English page sees French text without warning when a project
  or a bio has no English version; the `lang` attribute still lets assistive
  technologies read it in French.
