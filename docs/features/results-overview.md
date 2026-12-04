# Results overview

**Purpose.** Shows the training owner and editors who has travelled how far, which questions cause trouble, and what learners wrote as feedback.

## How it works

The Results link in the header opens the page. It shows three figures — the number of learners, how many completed every stop, and the average best score — then a table with one row per learner: their name and picture, each stop's best score (highlighted once passed) or "Watched", and when they were last active, most recent first. Below come the share of right answers per question and the feedback from colleagues, newest first. Refresh loads everything again.

## Data

Reads every learner's shared progress record and feedback list, and the learners' names and pictures from claude.ai.

## Rules

| Rule | Why | Source |
|---|---|---|
| Only the owner and editors get the Results link, as [permissions.md](../permissions.md) sets out; anyone else who opens the page sees a note pointing them to their own progress on the line map | — | proposed by Claude, accepted by Björn, 2026-12-04 · no test |
| Learners appear by their claude.ai name and picture, or as "Someone" when claude.ai gives no name; learners are not told on their own pages that the owner and editors see their name and scores | — | not recorded · no test |
| The share of right answers per question counts each learner's latest attempt only | — | not recorded · no test |
| The page loads at most 500 learners' records and 500 feedback lists; anyone beyond is left out without notice | — | not recorded · no test |
| If the results take longer than 10 seconds or fail, the page says they can't be reached right now | — | not recorded · no test |
| With no saved results yet, the page explains that learners need the Contributor role for their progress to show up | — | proposed by Claude, accepted by Björn, 2026-12-04 · no test |

## Open points

- Q3: whether learners must be told that their name and scores are visible to the owner and editors.
- Q10: whether the latest-attempt statistics, the 500-record limit and the 10-second wait are intended.
