# Narration recording

**Purpose.** Lets the course maintainer record, check and redo the narration clips on the Mac, so every scene of the film has a recorded voice in both languages.

**Users.** The course maintainer, on the Mac this folder lives on; README.md has the commands.

## How it works

The recorder reads every scene's text from the course content and records the scenes that have no clip yet or whose text changed since their clip was made. Each clip is saved with the page and listed in the clip manifest, which the [Film](film.md) reads. A full run can wait for a start time and runs unattended, German first, then English. Afterwards the Narration check page plays every clip next to its text, flags clips unusually long or short for their text, and collects the scenes ticked for another take into a list the maintainer can copy.

## Data

Reads the scene texts and the narrator samples. Writes one audio clip per scene and language and the clip manifest: which clips exist, how long each is, a fingerprint of the text it was recorded from, and which narrator sample each language used.

## Rules

| Rule | Why | Source |
|---|---|---|
| Only scenes without a clip, or whose text changed since their clip was recorded, are recorded again, unless a full re-recording is asked for | — | proposed by Claude, accepted by Björn, 2026-12-04 · no test |
| The clip manifest is updated after every clip | So a stopped run loses nothing and continues where it stopped | proposed by Claude, accepted by Björn, 2026-12-04 · no test |
| Recording runs on this Mac only, without Claude and without internet once the voice model is downloaded | No tokens, no costs | proposed by Claude, accepted by Björn, 2026-12-04 · no test |
| The narrator samples stay on this Mac and out of git | Anyone could imitate the voice from them | proposed by Claude, accepted by Björn, 2026-12-04 · no test |
| A sample is only ever the maintainer's own voice or a colleague's who has agreed to it | — | proposed by Claude, accepted by Björn, 2026-12-04 · hand test |
| After a sample is added or changed, every scene is recorded again | So all scenes use the same voice | proposed by Claude, accepted by Björn, 2026-12-04 · hand test |
| The English narration uses Chatterbox's built-in voice, as the clip manifest showed on 2026-12-04; only the German narration imitates a sample (see the overview's decisions) | — | not recorded · hand test |
| The recording script doesn't keep the Mac awake and the run pauses whenever the Mac sleeps, so the Mac stays plugged in with the lid open | — | proposed by Claude, accepted by Björn, 2026-12-04 · hand test |
| Every clip carries Chatterbox's inaudible watermark marking it as AI-generated | — | proposed by Claude, accepted by Björn, 2026-12-04 · no test |
| The Narration check flags a clip whose length per character is above 1.5 times or below 0.65 times the median of all clips | A clip far longer or shorter than its text usually takes may have a long pause, a repeat or a cut | proposed by Claude, accepted by Björn, 2026-12-04 · hand test |

## Open points

- Q12: whether the English narration should also imitate a sample rather than the built-in voice.
