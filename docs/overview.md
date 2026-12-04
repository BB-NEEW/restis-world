# Waste-to-Energy Line: technology training

A bilingual (English and German) online training that takes learners along a waste-to-energy plant as if it were a metro line: 13 stops from the tipping hall to the stack. Each stop has a short animated film with narration and captions, a quiz ("Check yourself"), learning goals, and an answer to the question "Does EEW use it?" drawn from public EEW sources. Resti, a crumpled piece of residual waste, is the tour guide.

## Who uses it

| Group | What they do with it | Devices and situations |
|---|---|---|
| Learners: NEEW colleagues and EEW staff | Watch a stop's film, pass its quiz, move on along the line; send feedback on a stop | A laptop at a desk, or a phone or tablet; sometimes where they can't play sound, so the film has to work with captions alone |
| Training owner and editors | Follow who has travelled how far and which questions cause trouble; read the feedback | On claude.ai only, where the shared results live |
| Course maintainer | Changes course text and records the narration on a Mac | The Mac this folder lives on |

## Main flows

1. **Take a stop**: Line map → a stop's page → Film → Check yourself → Next stop. Features: [Line map](features/line-map.md), [Film](features/film.md), [Check yourself](features/check-yourself.md), [Progress](features/progress.md).
2. **Read along or take the script away**: a stop's Voiceover script, on the page or as a text file. Feature: [Voiceover script](features/voiceover-script.md).
3. **Give feedback** on a stop. Feature: [Feedback](features/feedback.md).
4. **Follow the class**: the owner and editors open Results. Features: [Results overview](features/results-overview.md), [Feedback](features/feedback.md).
5. **Change the course**: the maintainer edits a scene's text; that scene falls back to the browser's own voice until it is recorded again. Features: [Narration recording](features/narration-recording.md), [Film](features/film.md).

## Main data flow

All course content — stops, scene texts in both languages, quizzes, learning goals, "Does EEW use it?" answers, sources and the animated scenes — lives in the code and ships with the page. The narration clips are recorded on the maintainer's Mac from that same text and ship with the page too. A learner's progress is kept in their browser; for a learner with the Contributor role on claude.ai it is also saved to the artifact's shared storage, together with their feedback, where the owner and editors read it.

## Decisions made outside the code

| Rule | Why | Source |
|---|---|---|
| This folder is the source of the training; the claude.ai artifact is a published copy that may lag behind | One place to change and document, so the two copies can't drift apart unnoticed | proposed by Claude, accepted by Björn, 2026-12-04 · no test |
| Every scene's narration is recorded in advance; the browser's own voice only stands in for a scene whose text changed since its recording, as [Film](features/film.md) describes | Voice output is mandatory and has to run smoothly | Björn, 2026-12-02 · hand test |
| The narration is recorded with Chatterbox Multilingual, an open-source voice that runs free on the maintainer's Mac | No money is to be spent on voices | proposed by Claude, accepted by Björn, 2026-12-02 · no test |
| The German narration imitates a German voice sample | The built-in voice gave the German narration a strong English accent; German has to sound clear | Björn, 2026-12-02 · hand test |
| Technical figures follow the project's WtE technology reference database; statements about EEW use public EEW sources only, and the footer tells learners to check supplier data before using numbers in investment work | — | not recorded · no test |
| Shared progress, feedback and the results overview exist only on claude.ai | They use claude.ai's artifact storage and sign-in, which exist nowhere else | proposed by Claude, accepted by Björn, 2026-12-04 · no test |

## Open points

- Q1: why EEW statements use public sources only.
- Q2: whether the claude.ai copy should be republished from this folder.
- Q3: whether learners must be told that the owner and editors see their name and scores.

## Where to look

- `README.md`: how to open the page on the Mac, set up the voice and record.
- `js/content.js`: every course text, quiz and animated scene.
- `js/app.js`: the line map, film player, quiz, progress, feedback and results overview.
- `audio/manifest.js`: which narration clips exist and which text each was recorded from.
- `tools/`: the narration recorder and the Narration check page.
- `css/styles.css`, `css/fonts.css`: styles and the self-hosted fonts.
- [architecture.md](architecture.md): what the page uses from claude.ai and where its storage rules live.
- [permissions.md](permissions.md): who sees what on claude.ai.
- [open-questions.md](open-questions.md): what only people can answer.
