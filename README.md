# slashome.me

Mon site personnel — présentation, projets, blog, citations.

Construit avec [Astro](https://astro.build), déployé sur GitHub Pages.

Voir [PLAN.md](PLAN.md) pour la feuille de route.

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

Le contenu vient du dépôt [slashome/_me](https://github.com/slashome/_me), cloné
dans `content/` par `pnpm run content` (et par la CI au déploiement).

| Quoi | Où |
|---|---|
| Articles du blog | `src/content/blog/*.md` |
| Projets | `content/data/projects.json` |
| Citations, personnes, sujets | `content/data/items/citations.json`, `agents.json`, `concepts.json` |
| Aphorismes | `content/data/journal/aphorismes.json` |
| Livres | `content/data/items/livres.json` |
| Compétences, apprentissages, objectifs (facultatifs) | `content/data/skills.json`, `learning.json`, `goals.json` |
| Pages | `src/pages/`, composées des tranches de `src/` (voir [ADR 0002](docs/adr/0002-full-feature-sliced-design.md)) |
| Styles | [Lumen](https://github.com/slashome/lumen) et ses jetons `--lu-*` |

Le déploiement part tout seul à chaque push sur `main`
(`.github/workflows/deploy.yml`).

## Licences

- **Code** : [MIT](LICENSE)
- **Contenu éditorial** : [CC BY 4.0](LICENSE-CONTENT)
