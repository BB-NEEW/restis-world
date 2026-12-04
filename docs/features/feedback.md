# Feedback

**Purpose.** Lets learners report an error, something unclear or an idea about a stop, straight from that stop's page, so the course can be corrected.

## How it works

Each stop's page has a box "Feedback on this stop". The learner writes and presses Send feedback; the box confirms it was saved, or says why it couldn't be. The owner and editors read all feedback in the [Results overview](results-overview.md).

## Data

Writes, per learner, a list of feedback entries: the stop, the text, the language and the time.

## Rules

| Rule | Why | Source |
|---|---|---|
| The feedback box appears only on claude.ai for a signed-in learner, and hides everywhere else | Feedback can only be stored on claude.ai | proposed by Claude, accepted by Björn, 2026-12-04 · no test |
| The box tells learners that only the training owner and editors can read their feedback, as [permissions.md](../permissions.md) sets out | — | proposed by Claude, accepted by Björn, 2026-12-04 · no test |
| When the save is refused for lack of the Contributor role, the box asks the learner to request that role from the owner; any other failure asks them to try again | — | proposed by Claude, accepted by Björn, 2026-12-04 · no test |
| One entry holds at most 4,000 characters, and each learner's latest 200 entries are kept; an older one is dropped without notice when a new one arrives | — | not recorded · no test |

## Open points

- Q9: whether the 4,000-character and 200-entry limits are intended.
