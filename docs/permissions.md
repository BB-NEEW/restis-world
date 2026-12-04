# Permissions

Who may do what applies on claude.ai only, where learners are signed in and the artifact's role decides their access. Anywhere else nobody is signed in: everyone can take the training, and their progress stays in their own browser.

| Rule | Why | Source | Enforced by |
|---|---|---|---|
| Anyone who can open the training can take every stop; with the Viewer role, their progress stays on their device and they can't send feedback | — | proposed by Claude, accepted by Björn, 2026-12-04 · no test | claude.ai's storage rules: the Viewer role may neither read nor write the shared records |
| A learner with the Contributor role saves their own progress and feedback to the shared storage and can read only their own | — | proposed by Claude, accepted by Björn, 2026-12-04 · no test | claude.ai's storage rules: each person reads and writes only their own results and feedback record |
| The owner and editors read everyone's progress and feedback, with each learner's claude.ai name and picture, in the Results overview | — | proposed by Claude, accepted by Björn, 2026-12-04 · no test | claude.ai's storage rules: the full results and feedback collections are readable only by the owner and editors; the Results link is hidden in the page for everyone else, which alone would protect nothing |

The storage rules are set on the claude.ai artifact, not kept in this folder ([architecture.md](architecture.md)).

## Open points

- Q3: whether learners must be told that the owner and editors see their name and scores.
