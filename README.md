# Waste-to-Energy Line: technology training

An animated, bilingual (EN/DE) training: 13 stops from the tipping hall to the stack, each with a
short narrated film, a quiz and the question "Does EEW use it?".

## Files

| Path | What it is |
|---|---|
| `index.html` | The page itself |
| `css/styles.css` | Styles |
| `css/fonts.css`, `fonts/` | Montserrat and Poppins, served from the project so visitors' browsers never contact Google (SIL Open Font License, texts in `fonts/`) |
| `js/content.js` | All course text (stations, narration, quizzes, sources) and the animated scenes |
| `js/app.js` | Map, film player, quiz, progress |
| `img/` | Logos |
| `audio/en/`, `audio/de/` | One recorded narration clip per scene and language |
| `audio/manifest.js` | Which clips exist, how long they are, and the text fingerprint they were made from |
| `voices/` | Optional narrator samples that the voice imitates (see `voices/README.md`) |
| `tools/` | The audio generator |
| `docs/` | What the code can't show: who the training is for, why each rule holds, and the open questions; start at `docs/overview.md` |

## Open it on this Mac

Any local web server works; for example, with the Ruby that ships with macOS, from this folder:

```bash
ruby -run -e httpd . -p 8765
```

Then open http://localhost:8765.

## Narration

Each scene plays its recorded clip. A clip is used only while its text still matches the
narration in `js/content.js`; if a sentence changes, that scene falls back to the browser's
own voice until it is recorded again. With narration off, the film runs on a timer with captions.

The clips are made with **Chatterbox Multilingual** (Resemble AI, MIT license, commercial use
allowed), which runs locally on this Mac at no cost. Every clip carries Resemble's inaudible
watermark that marks it as AI-generated.

### One-time setup

```bash
curl -LsSf https://astral.sh/uv/install.sh | sh
```

```bash
~/.local/bin/uv venv ~/.venvs/chatterbox --python 3.11 && ~/.local/bin/uv pip install --python ~/.venvs/chatterbox chatterbox-tts "setuptools<81"
```

(`setuptools` is needed by Chatterbox's watermarking component but isn't installed with it.)

The first recording also downloads the voice model (a few GB) from Hugging Face.

### Record

```bash
~/.venvs/chatterbox/bin/python tools/generate_audio.py --dry-run       # what would be recorded
~/.venvs/chatterbox/bin/python tools/generate_audio.py                 # record everything missing
~/.venvs/chatterbox/bin/python tools/generate_audio.py --only de/s2-b4 --take 2   # redo one scene
```

Only scenes whose text changed, or that have no clip yet, are recorded. The run can be stopped
and restarted at any time.

### Listen and check

With the local server running, open http://localhost:8765/tools/review.html. It lists every scene
with its text and recording, flags clips that are unusually long or short for their text, and
collects the scenes you tick for another take.

For a long unattended run (all scenes take roughly 13–17 hours on an M2 with 8 GB), use `tools/record_all.sh` (optionally with a start time, e.g. `tools/record_all.sh 15:00`). It records German, then English, and logs to `~/Library/Logs/wte-audio.log`. It doesn't keep the Mac awake by itself and pauses whenever the Mac sleeps, so keep the Mac plugged in with the lid open.

## Only on claude.ai

Shared progress across devices, the feedback form and the results page use claude.ai's
artifact services. Outside claude.ai, progress is kept in the browser and the feedback box
is hidden.
