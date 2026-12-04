# Progress

**Purpose.** Remembers, per learner, which stops they have watched and passed, so the line map shows how far they have come and the owner can follow the class.

## How it works

Every watched film and every quiz attempt is saved straight away, without the learner doing anything. On claude.ai, for a signed-in learner, the progress is also saved to the training's shared storage and brought back when they open the training on another device; elsewhere it stays in the browser it was made in. Who may save to the shared storage is on [permissions.md](../permissions.md).

## Data

Per stop: whether the film was watched, the best quiz score and the number of questions, the number of attempts, the answers of the latest attempt and when the stop was last touched. Kept in the browser and, on claude.ai, in one shared record per learner. The chosen language is kept in the browser only.

## Rules

| Rule | Why | Source |
|---|---|---|
| Progress is always kept in the browser; on claude.ai it is also saved to the shared storage after every change, for a learner [permissions.md](../permissions.md) allows to save | Outside claude.ai there is no shared storage | proposed by Claude, accepted by Björn, 2026-12-04 · no test |
| When the device's and the shared progress differ, a stop counts as watched if either says so, keeps the higher best score and the higher attempt count, and takes the latest answers from whichever was touched last | — | not recorded · no test |
| The language starts as the browser's language if that is German, otherwise English, and the learner's choice is remembered on the device | — | not recorded · no test |

## Open points

- Q8: whether the merge of device and shared progress and the starting language are intended as they are.
