# slashome.me

My personal site — introduction, projects, blog, quotes.

Built with [Astro](https://astro.build), deployed on GitHub Pages.

Decisions live in [`docs/adr/`](docs/adr/).

## Development

```bash
nvm use          # 22.12 minimum, see .nvmrc
pnpm install
pnpm dev         # http://localhost:4321
pnpm check       # astro check (strict TypeScript)
pnpm build       # static build into dist/
pnpm preview     # serves dist/, as it will be deployed
```

**No Docker, on purpose**: there is no database, no service, no backend —
nothing to isolate. The only thing that varies from one machine to another is
the Node version, and `.nvmrc` pins it at no cost. The day a service appears,
the question will come up again.

## Where content lives

All content lives in this repository, **one file per item**, one folder per
type, in `src/content/`. The file name is the id; other items refer to it by
that id (see
[ADR 0006](docs/adr/0006-store-content-as-one-file-per-item.md) and
[ADR 0004](docs/adr/0004-keep-content-as-json-tables-with-references.md)).

| What | Where |
|---|---|
| Blog posts | `src/content/blog/<YYYY-MM-DD>-<slug>/<language>.md` (`fr.md`, `en.md`, `es.md`) |
| Projects | `src/content/projects/<id>.json` |
| Quotes | `src/content/quotes/<id>.json` → `people`, `concepts` |
| People, subjects | `src/content/people/<id>.json`, `src/content/concepts/<id>.json` |
| Aphorisms | `src/content/aphorisms/<id>.json` → `concepts` |
| Books | `src/content/books/<id>.json` → `people`, `concepts` |
| Skills, learning, goals (optional) | `src/content/skills/`, `learning/`, `goals/`: one `<id>.json` per entry |
| Schemas | `src/content.config.ts` |
| Pages | `src/pages/`, composed from the slices of `src/` (see [ADR 0002](docs/adr/0002-full-feature-sliced-design.md)) |
| Styles | [Lumen](https://github.com/slashome/lumen) and its `--lu-*` tokens |

A post is a dated folder; each language file is a complete version of it
(title, description, tags, body), with no notion of an original. The URL stays
`/<language>/blog/<slug>/`, without the date.

The build fails on invalid data, a malformed file name or an id that leads
nowhere. `pnpm check` (or `pnpm dev`) generates the schemas in
`.astro/collections/`, and `.vscode/settings.json` maps them to each folder:
the editor completes and validates fields as you type.

Deployment runs on its own on every push to `main`
(`.github/workflows/deploy.yml`).
