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

Tout le contenu est dans ce dépôt. Les données sont des tables JSON, une par type,
dans `src/content/data/` : chaque entrée y est écrite une fois, sous son
identifiant, et les autres la citent par cet identifiant (voir
[ADR 0004](docs/adr/0004-keep-content-as-json-tables-with-references.md)).

| Quoi | Où |
|---|---|
| Articles du blog | `src/content/blog/*.md` |
| Projets | `src/content/data/projects.json` |
| Citations | `src/content/data/quotes.json` → `people`, `concepts` |
| Personnes, sujets | `src/content/data/people.json`, `concepts.json` |
| Aphorismes | `src/content/data/aphorisms.json` → `concepts` |
| Livres | `src/content/data/books.json` → `people`, `concepts` |
| Compétences, apprentissages, objectifs (facultatifs) | `src/content/data/skills.json`, `learning.json`, `goals.json` |
| Schémas des tables | `src/content.config.ts` |
| Pages | `src/pages/`, composées des tranches de `src/` (voir [ADR 0002](docs/adr/0002-full-feature-sliced-design.md)) |
| Styles | [Lumen](https://github.com/slashome/lumen) et ses jetons `--lu-*` |

Le build échoue sur une donnée invalide ou un identifiant qui ne mène nulle part.
Chaque fichier déclare son `$schema`, que `pnpm check` (ou `pnpm dev`) génère dans
`.astro/collections/` : l'éditeur complète et valide les champs en direct.

Le déploiement part tout seul à chaque push sur `main`
(`.github/workflows/deploy.yml`).

## Licences

- **Code** : [MIT](LICENSE)
- **Contenu éditorial** : [CC BY 4.0](LICENSE-CONTENT)
