# 0003 — Keep `/profile/` as the owner's page, without the game register

- **Status**: Accepted
- **Date**: 2026-12-05
- **Supersedes**: [0001](./0001-profile-plutot-que-a-propos.md)

## Context

ADR 0001 chose `/profile/` because the site was a video-game menu: the profile
was the player's, and the other screens had to stay in the same register. It
also said when it would fall: once the page no longer holds anything from the
game, the word no longer stands on that ground, and the ADR is replaced.

The redesign removes the game: the site is now a plain site on Lumen, with
Accueil, Projets, Profil, Blog and Culture. The reasoning of 0001 no longer
holds, so it is replaced as it asked to be.

## Decision

**The page stays at `/profile/`, labelled « Profil ».**

- "Profile" is the ordinary word for the page about a person on a personal
  site; it needs no register around it to be understood.
- The URL is already public; changing it would cost a broken link and buy
  nothing.
- The page shows who the owner is and where to reach them. It also holds
  "Compétences", "J'apprends" and "Objectifs", which appear only when `_me`
  provides `skills.json`, `learning.json` or `goals.json` (shapes in
  `src/entities/profile/model/profile.ts`).

## Consequences

- The other sections are no longer bound to a game vocabulary: their labels are
  plain French words.
- `/about/` is still not created nor redirected: it never existed publicly.
