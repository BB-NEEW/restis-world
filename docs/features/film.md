# Film

**Purpose.** Each stop's short animated film, the core of the lesson: Resti narrates a few scenes while the animation shows what is said.

## How it works

The film is a sequence of scenes. The learner presses Play; each scene's animation runs while its narration plays and its text shows as a caption beneath. Play turns into Pause, and back into Continue or Replay. Previous and next buttons and a segment bar jump between scenes, and a counter shows the current scene. The narration button switches the voice on and off; with it off, each scene runs on a timer with its caption. A film played to its last scene marks the stop as watched.

## Data

Reads the scenes' texts in the current language from the course content and the list of recorded clips from the clip manifest. Writes "watched" to [Progress](progress.md).

## Rules

| Rule | Why | Source |
|---|---|---|
| A scene plays its recorded clip only while the clip was recorded from the scene's current text | — | proposed by Claude, accepted by Björn, 2026-12-04 · no test |
| Without a matching clip the browser's own voice reads the scene, choosing the most natural voice the device offers for the language and never a novelty voice; without a browser voice the scene runs on a timer | — | proposed by Claude, accepted by Björn, 2026-12-04 · no test |
| The browser's voice reads a scene in pieces of at most about 220 characters | Some browser voices stop after about 15 seconds | proposed by Claude, accepted by Björn, 2026-12-04 · hand test |
| Pausing while the browser's voice reads restarts that scene on Continue | The browser's voice can't pause reliably | proposed by Claude, accepted by Björn, 2026-12-04 · hand test |
| On a timer, a scene lasts about one second per 2.45 words plus 1.4 seconds, between 5 and 60 seconds; scenes are 350 ms apart | — | not recorded · no test |
| The next scene's clip loads while the current one plays | So the next scene starts without a gap | proposed by Claude, accepted by Björn, 2026-12-04 · hand test |
| The list of clips is fetched fresh on every visit, and each clip's address changes when it is re-recorded | So learners never get an outdated list or a stale recording from the browser cache | proposed by Claude, accepted by Björn, 2026-12-04 · no test |
| The narration switch is shown only where a voice is possible, and the choice is remembered on the device | — | not recorded · no test |
| A note under the film tells learners that the narration is a recorded AI voice, and that captions carry the film with narration off | — | not recorded · no test |

## Open points

- Q5: whether the timer pacing, the remembered narration choice, and the AI-voice note are intended as they are.
