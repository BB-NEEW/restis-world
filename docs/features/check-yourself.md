# Check yourself

**Purpose.** The quiz on each stop's page that decides whether the learner has completed the stop.

## How it works

Questions come one at a time with up to four answer options. At the end the score shows with a pass or fail message and a Try again button; after the last stop, the next-stop button leads back to the line map.

## Data

Reads the stop's questions from the course content. Writes the best score, the number of questions, the number of attempts and the answers of the latest attempt (right or wrong per question) to [Progress](progress.md).

## Rules

| Rule | Why | Source |
|---|---|---|
| A stop is passed with at least 80% right answers | — | proposed by Claude, accepted by Björn, 2026-12-04 · no test |
| Each regular stop has 5 questions; the final stop has 24 across the whole line | — | not recorded · no test |
| The answer options appear in a new random order on every attempt | — | not recorded · no test |
| One pick per question, shown right or wrong at once with the explanation | — | not recorded · no test |
| The quiz is open without watching the film first, and can be retried any number of times; the best score counts | — | not recorded · no test |
| The button to the next stop appears only after a pass | — | not recorded · no test |
| After a quiz the page says "Saved to your progress." whenever shared storage is available, even when the save to it is refused; otherwise "Saved on this device only." | defect | Q7 · no test |

## Open points

- Q6: whether the rules marked `not recorded` are intended.
- Q7: whether the save message should reflect whether the shared save succeeded.
