"""Record the narration of every scene with Chatterbox, a free open-source voice (MIT license).

Run from the project folder, with the Python environment Chatterbox is installed in (see README.md):
    ~/.venvs/chatterbox/bin/python tools/generate_audio.py                      # everything not yet recorded
    ~/.venvs/chatterbox/bin/python tools/generate_audio.py --lang de --station 2
    ~/.venvs/chatterbox/bin/python tools/generate_audio.py --only de/s2-b4 --take 2   # redo one scene, new take

What it does:
  1. Reads every narration line from js/content.js (via tools/extract_narration.js).
  2. Skips scenes whose recording still matches their text, so after a text change
     only that scene is recorded again.
  3. Records each scene sentence by sentence, joins the pieces, and saves it as
     audio/<lang>/sNN-bNN.m4a (AAC, small and playable in every browser).
  4. Updates audio/manifest.js, which tells the page which clips exist and how long they are.

Voice: put a 10-20 second recording of the narrator into voices/en.m4a and voices/de.m4a
(or one voices/narrator.m4a for both; .wav, .aiff and .mp3 work too). Without them
Chatterbox uses its built-in voice. See voices/README.md.
"""

import argparse
import hashlib
import json
import os
import re
import subprocess
import sys
import tempfile
import time
import wave
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MANIFEST = ROOT / "audio" / "manifest.js"
PREFIX = "window.WTE_AUDIO = "
SETTINGS = {"exaggeration": 0.5, "cfg_weight": 0.5, "temperature": 0.8}
PAUSE_BETWEEN_SENTENCES = 0.22  # seconds
BITRATE = 64000  # AAC, mono speech


def text_hash(s: str) -> str:
    """FNV-1a over UTF-8, the same fingerprint js/app.js computes."""
    h = 0x811C9DC5
    for b in s.encode("utf-8"):
        h ^= b
        h = (h * 0x01000193) & 0xFFFFFFFF
    return f"{h:08x}"


def file_version(path):
    """Short fingerprint of the audio file; the page adds it to the URL so browsers never play a stale copy."""
    return hashlib.sha1(path.read_bytes()).hexdigest()[:8]


def narration():
    out = subprocess.run(
        ["osascript", "-l", "JavaScript", str(ROOT / "tools" / "extract_narration.js"), str(ROOT / "js" / "content.js")],
        check=True, capture_output=True, text=True,
    ).stdout
    return json.loads(out)


def load_manifest():
    if MANIFEST.exists():
        txt = MANIFEST.read_text("utf-8").strip()
        if txt.startswith(PREFIX):
            return json.loads(txt[len(PREFIX):].rstrip(";"))
    return {"voice": None, "clips": {}}


def save_manifest(m):
    m["clips"] = dict(sorted(m["clips"].items(), key=lambda kv: (kv[0][:2], *map(int, re.findall(r"\d+", kv[0])))))
    MANIFEST.write_text(PREFIX + json.dumps(m, ensure_ascii=False, indent=1) + ";\n", "utf-8")


def sentences(text, max_len=240):
    """Short pieces keep the model stable; long inputs can drift or cut off."""
    parts, out = re.findall(r"[^.!?…]+[.!?…]*\s*", text) or [text], []
    for p in parts:
        if out and len(out[-1]) + len(p) <= max_len:
            out[-1] += p
        else:
            out.append(p)
    return [s.strip() for s in out if s.strip()]


VOICE_CACHE = Path(tempfile.gettempdir()) / "wte-voices"


def voice_prompt(lang):
    """The narrator sample for this language, as a WAV file (other formats are converted)."""
    for stem in (lang, "narrator"):
        for ext in (".wav", ".m4a", ".aiff", ".mp3"):
            p = ROOT / "voices" / (stem + ext)
            if not p.exists():
                continue
            if ext == ".wav":
                return str(p)
            VOICE_CACHE.mkdir(exist_ok=True)
            out = VOICE_CACHE / f"{stem}.wav"
            if not out.exists() or out.stat().st_mtime < p.stat().st_mtime:
                subprocess.run(["afconvert", "-f", "WAVE", "-d", "LEI16", str(p), str(out)], check=True)
            return str(out)
    return None


def voice_name(lang):
    for stem in (lang, "narrator"):
        for p in sorted((ROOT / "voices").glob(stem + ".*")):
            if p.suffix in (".wav", ".m4a", ".aiff", ".mp3"):
                return p.name
    return "built-in"


def load_model(device="auto"):
    os.environ.setdefault("PYTORCH_ENABLE_MPS_FALLBACK", "1")
    import torch

    if device == "auto":  # mps = the Mac's graphics chip
        device = "mps" if torch.backends.mps.is_available() else "cpu"
    from chatterbox.mtl_tts import ChatterboxMultilingualTTS

    print(f"Loading Chatterbox on {device} …", flush=True)
    return torch, ChatterboxMultilingualTTS.from_pretrained(device=device)


def write_wav(path, samples, sr):
    import numpy as np

    pcm = (np.clip(samples, -1.0, 1.0) * 32767).astype("<i2")
    with wave.open(str(path), "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(sr)
        w.writeframes(pcm.tobytes())


def record(torch, model, text, lang, seed):
    import numpy as np

    prompt = voice_prompt(lang)
    pieces = []
    for k, s in enumerate(sentences(text)):
        torch.manual_seed(seed + k)
        wav = model.generate(s, language_id=lang, audio_prompt_path=prompt, **SETTINGS)
        pieces.append(wav.squeeze().detach().cpu().numpy())
        pieces.append(np.zeros(int(model.sr * PAUSE_BETWEEN_SENTENCES), dtype="float32"))
    return np.concatenate(pieces[:-1]), model.sr


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--lang", choices=["en", "de"], help="only this language")
    ap.add_argument("--station", type=int, action="append", help="only this station (repeatable)")
    ap.add_argument("--only", action="append", help='only this scene, e.g. "de/s2-b4" (repeatable)')
    ap.add_argument("--limit", type=int, help="stop after this many recordings")
    ap.add_argument("--force", action="store_true", help="record again even if the clip is up to date")
    ap.add_argument("--take", type=int, default=0, help="another take: changes the random seed")
    ap.add_argument("--dry-run", action="store_true", help="only list what would be recorded")
    # On the M2 with 8 GB this was built on, the processor was 2-3x faster than the graphics chip.
    ap.add_argument("--device", choices=["auto", "mps", "cpu"], default="cpu", help="cpu = processor (default), mps = graphics chip")
    args = ap.parse_args()

    manifest = load_manifest()
    untagged = [c for c in manifest["clips"].values() if "v" not in c and (ROOT / c["f"]).exists()]
    for clip in untagged:  # clips recorded before version tags existed
        clip["v"] = file_version(ROOT / clip["f"])
    if untagged:
        save_manifest(manifest)
    todo = []
    for x in narration():
        key = f"{x['lang']}/s{x['station']}-b{x['beat']}"
        if args.lang and x["lang"] != args.lang:
            continue
        if args.station and x["station"] not in args.station:
            continue
        if args.only and key not in args.only:
            continue
        h = text_hash(x["text"])
        clip = manifest["clips"].get(key)
        if not args.force and clip and clip["h"] == h and (ROOT / clip["f"]).exists():
            continue
        todo.append((key, x, h))
    if args.limit:
        todo = todo[: args.limit]

    chars = sum(len(x["text"]) for _, x, _ in todo)
    print(f"{len(todo)} scenes to record ({chars:,} characters).", flush=True)
    if args.dry_run or not todo:
        for key, x, _ in todo:
            print(f"  {key}: {x['text'][:70]}…")
        return

    torch, model = load_model(args.device)
    manifest["voice"] = {
        "model": "Chatterbox Multilingual (Resemble AI, MIT)",
        "prompts": {lang: voice_name(lang) for lang in ("en", "de")},
        **SETTINGS,
    }
    started, done_chars = time.time(), 0
    with tempfile.TemporaryDirectory() as tmp:
        for n, (key, x, h) in enumerate(todo, 1):
            t = time.time()
            samples, sr = record(torch, model, x["text"], x["lang"], seed=int(h, 16) + 1000 * args.take)
            wav_path = Path(tmp) / "clip.wav"
            write_wav(wav_path, samples, sr)
            rel = f"audio/{x['lang']}/s{x['station']:02d}-b{x['beat']:02d}.m4a"
            (ROOT / rel).parent.mkdir(parents=True, exist_ok=True)
            subprocess.run(["afconvert", "-f", "m4af", "-d", "aac", "-b", str(BITRATE), str(wav_path), str(ROOT / rel)], check=True)
            ms = round(len(samples) / sr * 1000)
            manifest["clips"][key] = {"f": rel, "ms": ms, "h": h, "v": file_version(ROOT / rel)}
            save_manifest(manifest)  # after every clip, so an interrupted run loses nothing
            done_chars += len(x["text"])
            spent = time.time() - started
            eta = spent / done_chars * (chars - done_chars)
            print(f"[{n}/{len(todo)}] {key}: {ms / 1000:.1f} s of audio in {time.time() - t:.0f} s · about {eta / 60:.0f} min left", flush=True)
    print("Done.", flush=True)


if __name__ == "__main__":
    sys.exit(main())
