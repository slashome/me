# 0002 — Adopt full Feature-Sliced Design (segments + public index barrels)

- **Status**: Accepted
- **Date**: 2026-12-05

## Context

`src/` already used the Feature-Sliced Design layer names (`app`, `widgets`,
`entities`, `shared`), but only as folders: components, data and helpers sat
side by side in each slice, and every consumer imported the file it needed by
its full path. Nothing marked what a slice offers to the rest of the site, so
moving a file inside a slice broke its consumers.

The redesign is about to add Lumen and new widgets. Doing it on top of the loose
structure would multiply deep imports before anyone fixes them.

## Decision

**`src/` follows full Feature-Sliced Design.**

- Layers import downward only: `app` → `widgets` → `features` → `entities` →
  `shared`. Astro's `src/pages/` is the routing of the `app` layer: route files
  stay thin and compose the `app/layouts` layout with slices below it.
- A slice splits its code into segments, only the ones it needs: `ui/`
  (components), `model/` (data, types), `lib/` (helpers), `api/` or `config/`.
- Each slice exposes a public API in `index.ts`. Astro components are
  re-exported from it (`export { default as ProjectCard } from
  './ui/ProjectCard.astro'`). Code outside the slice imports that barrel, never
  a file inside it.
- `shared` has no slices. `shared/config` exposes one `index.ts`. Each library
  of `shared/lib` gets its own folder and `index.ts`, so a client-side script
  importing `shared/lib/keyboard` never pulls in a server-only library such as
  `shared/lib/content` (`node:fs`).
- A layer or segment is created when something goes in it, not before.

## Consequences

- Moving a file inside a slice only touches the slice and its `index.ts`.
- A deep import or an upward import is a review error, not a style choice.
- The restructuring changed no output: the built `dist/` is identical to the
  previous one apart from the commit hash shown on the title screen.
- Slices slated for removal by the redesign (`widgets/title-screen`,
  `widgets/decor`, `widgets/inventory`, `entities/inventory`) were left in their
  previous shape and still use deep imports until they are deleted.
