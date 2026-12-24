# 0006 — Store content as one file per item

- **Status**: Accepted
- **Date**: 2026-12-14
- **Supersedes**: the storage layout of [0004](./0004-keep-content-as-json-tables-with-references.md) (one JSON table per type) and the post storage of [0005](./0005-serve-the-site-in-french-english-and-spanish.md) (`blog/` originals and `blog-translations/`)
- **Note (2026-12-24)**: the `aphorisms` collection and the pen name described
  below were removed from the site; the owner's aphorisms moved to his
  private manifesto material. This ADR's description of them is kept for
  history.

## Context

ADR 0004 kept every entity type in one JSON table: `quotes.json` reached 180 KB
and a hundred entries, and every new quote, translation or fix touched that
one file. Two changes in flight conflicted as soon as they edited neighbouring
entries, a diff showed a slice of a long file rather than the item, and the
pages relied on the order of the keys in the table, which no schema checks
and no editor shows as meaningful.

Posts followed another shape: the original in `src/content/blog/<slug>.md`,
each translation in `src/content/blog-translations/<lang>/<slug>.md` pointing
back with `translationOf`. One post was spread over three folders, the date
lived only in the original's frontmatter, and the site does not treat a post
as having an original: each language version is written for its readers.

The owner wants a layout that holds for the long term: an item is found,
added, reviewed and deleted as one file.

## Decision

**Every content item is one file, in one folder per entity type, named after
its id.**

- Data: `src/content/<type>/<id>.json` for `quotes`, `aphorisms`, `people`,
  `concepts`, `books`, `projects`, `skills`, `learning` and `goals`. The file
  name without its extension is the id, kept as written (no slugification),
  so the slug check of the integrity pass reports a bad file name.
- Each file holds one entry in the shape of ADR 0004: `lang`, the
  translatable fields, `translations` keyed by language, and references by id.
  The schemas stay strict and every relation stays a `reference()`; Astro and
  the build-time integrity check both fail the build on an id that leads
  nowhere.
- Collections read the folders with Astro's `glob()` loader. A folder without
  any item (`skills/`, `learning/`, `goals/` today) holds a `.gitkeep`; the
  loader logs that it found no file and the collection is empty.
- Files carry no `$schema` key: the strict schemas would reject it as data.
  `.vscode/settings.json` maps each folder to the JSON schema Astro writes in
  `.astro/collections/` on `astro sync`, which gives completion and validation
  in the editor.
- Order is no longer a property of a file. Each loader sorts explicitly and
  stably, ending on the id:
  - quotes and aphorisms, in one list: by author, using the person's
    `sortName`, else `name` (the pen name of the aphorisms sorts as
    "Bonifas-Tourel"), compared with `Intl.Collator` in the site language;
    quotes without an author last;
  - posts: by date, newest first;
  - books: pinned first, then by shelf (reading, read, unread, wanted), then
    by `added`;
  - projects: featured first, then by status (active, dormant, archived),
    then by name;
  - people: by `sortName`, else `name` (French collation);
  - concepts, skills, learning, goals: by id.
  No `order` field exists; one is added only to the type that needs a hand
  ordering.
- Posts: `src/content/blog/<YYYY-MM-DD>-<slug>/<lang>.md`, one file per
  language version, each with its own `title`, `description`, `tags`, optional
  `draft` and the editorial fields of ADR 0004 (`translatedBy`,
  `translatorNote`, `source`). The folder name gives the date and the slug, so
  the date is written once and the folders sort chronologically. The URL stays
  `/<lang>/blog/<slug>/`, without the date. A page whose language has no
  version shows the first existing one in the order French, English, Spanish.
  The post loader fails the build on a folder or file name outside that
  pattern, or on two folders with the same slug.

## Consequences

- Adding a quote is adding `src/content/quotes/<id>.json`; adding a concept is
  adding `src/content/concepts/<id>.json`. Renaming an id is renaming a file
  and its references.
- A pull request lists the items it touches by file name, and two changes on
  different items never conflict.
- About 250 small files instead of nine tables. Tools that read the content
  (DuckDB's `read_json`, `jq`) take a glob instead of a file.
- Adding a post is adding a folder with at least one language file; adding a
  language version is adding a file next to the others.
- The order of the quotes page changed once, from the import order of the old
  table to the alphabetical order of the authors, aphorisms included.
