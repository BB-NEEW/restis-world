# UI and UX decisions

Decisions that hold across the whole training.

## Language and wording

| Rule | Why | Source |
|---|---|---|
| Every text exists in English and German, and the EN/DE switch in the header changes the whole page at once | — | not recorded · no test |
| The German text addresses learners informally, with "du" | — | not recorded · hand test |

## Look

| Rule | Why | Source |
|---|---|---|
| The page carries the NEEW Ventures logo and uses mint as the accent colour on graphite and near-black, with Poppins for headings and Montserrat for text | — | not recorded · hand test |
| Each of the four stages has its own colour, used on the line map, in the stage labels and in the films | — | not recorded · hand test |
| The fonts are served from the project itself | So learners' browsers never contact Google | proposed by Claude, accepted by Björn, 2026-12-04 · no test |
| The page turns dark when the device is set to dark mode, with a light and a dark version of the logo | — | not recorded · hand test |
| On screens narrower than 860 pixels, a stop's page stacks its two columns into one | — | not recorded · hand test |

## Accessibility

| Rule | Why | Source |
|---|---|---|
| Captions show every scene's narration under the film, whether the narration is on or off | — | not recorded · hand test |
| The films' animations stop when the device asks for reduced motion | — | not recorded · hand test |

## Where to look

- `css/styles.css`: the colour and type tokens at the top, dark mode, the narrow-screen layout and the reduced-motion rule.
- `css/fonts.css` and `fonts/`: the self-hosted fonts and their licences.
- `img/`: the light and dark logo.
- `js/content.js`: every text in both languages (the `UI` table for the page's labels) and the animated scenes.

## Open points

- Q2: whether the claude.ai copy should be republished from this folder.
- Q13: whether the rules marked `not recorded` on this page are intended as they are.
