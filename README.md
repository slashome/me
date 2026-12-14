# slashome.me

Mon site personnel — présentation, projets, blog, citations.

Construit avec [Astro](https://astro.build), déployé sur GitHub Pages.

Les décisions sont dans [`docs/adr/`](docs/adr/).

## Développement

```bash
nvm use          # 22.12 minimum, voir .nvmrc
pnpm install
pnpm dev         # http://localhost:4321
pnpm check       # astro check (TypeScript strict)
pnpm build       # build statique dans dist/
pnpm preview     # sert dist/, tel qu'il sera déployé
```

**Pas de Docker, et c'est délibéré** : il n'y a ni base, ni service, ni backend —
rien à isoler. La seule chose qui varie d'une machine à l'autre est la version de
Node, et `.nvmrc` la fixe pour un coût nul. Le jour où un service apparaît, la
question se reposera.

## Où vit le contenu

Tout le contenu est dans ce dépôt, **un fichier par élément**, un dossier par type,
dans `src/content/`. Le nom du fichier est l'identifiant ; les autres éléments le
citent par cet identifiant (voir
[ADR 0006](docs/adr/0006-store-content-as-one-file-per-item.md) et
[ADR 0004](docs/adr/0004-keep-content-as-json-tables-with-references.md)).

| Quoi | Où |
|---|---|
| Articles du blog | `src/content/blog/<AAAA-MM-JJ>-<slug>/<langue>.md` (`fr.md`, `en.md`, `es.md`) |
| Projets | `src/content/projects/<id>.json` |
| Citations | `src/content/quotes/<id>.json` → `people`, `concepts` |
| Personnes, sujets | `src/content/people/<id>.json`, `src/content/concepts/<id>.json` |
| Aphorismes | `src/content/aphorisms/<id>.json` → `concepts` |
| Livres | `src/content/books/<id>.json` → `people`, `concepts` |
| Compétences, apprentissages, objectifs (facultatifs) | `src/content/skills/`, `learning/`, `goals/` : un `<id>.json` par entrée |
| Schémas | `src/content.config.ts` |
| Pages | `src/pages/`, composées des tranches de `src/` (voir [ADR 0002](docs/adr/0002-full-feature-sliced-design.md)) |
| Styles | [Lumen](https://github.com/slashome/lumen) et ses jetons `--lu-*` |

Un article est un dossier daté ; chaque fichier de langue en est une version
complète (titre, description, étiquettes, texte), sans notion d'original. L'URL
reste `/<langue>/blog/<slug>/`, sans la date.

Le build échoue sur une donnée invalide, un nom de fichier mal formé ou un
identifiant qui ne mène nulle part. `pnpm check` (ou `pnpm dev`) génère les schémas
dans `.astro/collections/`, et `.vscode/settings.json` les associe à chaque dossier :
l'éditeur complète et valide les champs en direct.

Le déploiement part tout seul à chaque push sur `main`
(`.github/workflows/deploy.yml`).
