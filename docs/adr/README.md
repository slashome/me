# Décisions d'architecture

Une décision par fichier, numérotée, jamais renumérotée. Le format est celui de
Michael Nygard : *Contexte*, *Décision*, *Conséquences*, plus un *Statut*.

Convention reprise telle quelle de [slashome/ariane](https://github.com/slashome/ariane/tree/develop/docs/adr),
délibérément : un projet n'a pas besoin d'inventer une seconde convention pour
lui-même.

- Une décision remplacée passe en `Superseded by NNNN` et **reste en place**. On
  ne réécrit pas l'histoire d'une décision, on la date.
- Un numéro n'est jamais réutilisé.
- On n'écrit une ADR que quand la décision est **coûteuse à défaire** ou quand
  elle sera **incompréhensible dans six mois** sans son motif.

| # | Décision | Statut |
|---|---|---|
| [0001](./0001-profile-plutot-que-a-propos.md) | `/profile/` plutôt que `/about/` ou `/character/` | Superseded by 0003 |
| [0002](./0002-full-feature-sliced-design.md) | Adopt full Feature-Sliced Design (segments + public index barrels) | Accepted |
| [0003](./0003-keep-profile-as-a-plain-page.md) | Keep `/profile/` as the owner's page, without the game register | Accepted |
| [0004](./0004-keep-content-as-json-tables-with-references.md) | Keep content as plain JSON tables with id references inside the site repo | Accepted, layout superseded by 0006 |
| [0005](./0005-serve-the-site-in-french-english-and-spanish.md) | Serve the site in French, English and Spanish with prefixed URLs | Accepted, posts superseded by 0006, display rule by 0007 |
| [0006](./0006-store-content-as-one-file-per-item.md) | Store content as one file per item | Accepted |
| [0007](./0007-show-the-source-language-only-on-quotes-and-book-titles.md) | Show the source language only on quotes and book titles | Accepted |
