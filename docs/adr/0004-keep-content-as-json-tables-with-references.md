# 0004 — Keep content as plain JSON tables with id references inside the site repo

- **Status**: Accepted; storage layout superseded by [0006](./0006-store-content-as-one-file-per-item.md)
- **Date**: 2026-12-14
- **Note (2026-12-24)**: the `aphorisms` collection described below was removed
  from the site; the owner's aphorisms moved to his private manifesto
  material. This ADR's description of them is kept for history.

## Context

The site's data (quotes, people, concepts, aphorisms, books, projects) lived in a
separate repository, `slashome/_me`. The split was meant to let anyone fork the
site as an engine and fill it with their own content. In practice it cost more
than it gave:

- Two repositories to keep in step: the site cloned `_me` at build time, `_me`
  pinned a version of the site to validate against (`.engine-version`), and a
  `repository_dispatch` token had to wake the site's deploy on every content
  merge. A change of data shape meant two pull requests.
- The validation rules lived in a draft engine (`_draft/collection/`, since
  removed; its ideas are kept in the Ariane reflexion `slashome/me#R011`) that
  the site never ran; the site itself read the files with `JSON.parse` and
  trusted them.
- The files repeated what their location already said (`"type": "citation"` on
  every quote, `"kind": "aphorisme"` on every aphorism) and stored translations
  as arrays, so nothing stopped two translations into the same language.
- The site is going multilingual (French by default, English, Spanish): every
  text needs its original language and its translations in one predictable
  shape.

The owner wants files a person can read and edit by hand, in a diff, without a
tool. A database such as SQLite would give real constraints but turn every edit
into a query and every review into a binary diff.

## Decision

> The layout below (one table per type, file order) is superseded by ADR 0006:
> each item is now its own file. The data shape, the references and the
> integrity check still hold.

**Content lives in this repository, in `src/content/data/`, as one JSON file per
entity type, read through Astro content collections.**

- One table per type: `people`, `concepts`, `quotes`, `aphorisms`, `books`,
  `projects`, and the optional `skills`, `learning`, `goals`. Each file is an
  object keyed by the entry's id (a slug); each entity is written once.
- A relation is an id on the owning side: `quote.credits[].agent` and
  `book.credits[].agent` point to `people`, `quote.concepts`,
  `aphorism.concepts` and `book.concepts` point to `concepts`,
  `translations.*.translatedBy` points to `people`. Every relation is a
  `reference()` in `src/content.config.ts`.
- A credit carries its own attributes (`roles`), but it stays inside the quote
  or book that owns it rather than in a separate association file: a credit
  never exists without its item, and splitting it out would spread one quote
  across two files.
- Every translatable entity carries the language of its text in `lang`
  (BCP 47) and its translations in `translations`, keyed by language, holding
  the same translatable fields:

  ```json
  "burke-triompher-mal-n-a": {
    "lang": "en",
    "text": "The only thing necessary…",
    "translations": {
      "fr": { "text": "Pour triompher, le mal…", "translatorNote": "…" }
    }
  }
  ```

  Translatable fields: quote and aphorism `title` and `text`, book `title`,
  project `description` and `tags`, person `bio` and nickname `text`, concept
  `name`, profile entry `name` and `note`. Every translation may carry
  editorial fields (`translatorNote`, `translatedBy`, `source`) that are never
  rendered.
- A translation written by Claude is credited like any other: `translatedBy`
  points to the `claude` entry of `people`, whose `kind` is `software`. The
  people loader drops every `software` entry, so Claude never shows in a list
  of authors or a person sheet, while the reference stays checked. No note
  repeats the credit: `translatorNote` keeps only what the translator chose.
- The schemas are strict: an unknown key, a language outside the closed list, a
  translation into the original language or a person credited twice fails the
  build. A build-time check, run once from the base layout, walks every
  reference and fails the build on an id that leads nowhere.
- Pages list entries in the order of the file: Astro's store sorts by id, so
  loaders restore the file order.
- Each file declares `"$schema": "../../../.astro/collections/<name>.schema.json"`.
  Astro writes those schemas from the collections on `astro sync` (run by `dev`,
  `check` and `build`), which gives completion and validation in the editor.

## Consequences

- One repository, one pull request per change, one deploy trigger. The
  `content` script, the `_me` checkout and the `repository_dispatch` trigger
  are gone.
- Referential integrity is checked at build time, not by convention: a typo in
  a concept or a person id stops the deploy with the path of the bad value.
- Adding a quote: add an entry to `quotes.json` under a new slug, with `lang`,
  `text`, `credits` pointing to ids of `people.json` (add the person there
  first if needed) and `concepts` pointing to ids of `concepts.json`. Adding a
  concept: add `"<slug>": { "name": "…", "lang": "fr" }` to `concepts.json`.
- Adding a translation: add `translations.<lang>` with the same fields as the
  original; the site will pick it once the language switch exists.
- The site is no longer a separate engine for someone else's content. Forking
  it means replacing `src/content/`, which is the same amount of work as
  replacing `_me` was.
- If querying the content ever matters (counts, joins, audits), DuckDB reads
  these JSON files directly (`read_json`), without a database to maintain.
