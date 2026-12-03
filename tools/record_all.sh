#!/bin/zsh
# Records every narration clip that is missing or out of date: German first, then English.
# Runs only on this Mac, without Claude: no tokens, no costs, no internet needed.
#
#   tools/record_all.sh           start now
#   tools/record_all.sh 15:00     wait until 15:00 today, then start
#
# Progress:  tail -5 ~/Library/Logs/wte-audio.log
# Stop:      pkill -f record_all.sh; pkill -f generate_audio.py   (a restart continues where it stopped)
# Keep the Mac plugged in with the lid open: a closed lid puts it to sleep and pauses the recording.

cd "${0:A:h}/.." || exit 1
LOG=~/Library/Logs/wte-audio.log
PY=~/.venvs/chatterbox/bin/python
export HF_HUB_OFFLINE=1   # the voice model is already downloaded
export TQDM_DISABLE=1     # keep the log readable

{
  if [[ -n "$1" ]]; then
    target=$(date -j -f "%H:%M:%S" "$1:00" +%s) || exit 1
    echo "$(date '+%d.%m. %H:%M') waiting until $1"
    while (( $(date +%s) < target )); do sleep 30; done
  fi

  english_force=()
  if [[ -f ~/Downloads/Rest_en.m4a && ! -f voices/en.m4a ]]; then
    cp ~/Downloads/Rest_en.m4a voices/en.m4a
    english_force=(--force)   # re-record the English test scene in the new voice too
    echo "Using the English voice sample from Downloads"
  fi

  echo "$(date '+%d.%m. %H:%M') recording German"
  "$PY" -W ignore tools/generate_audio.py --lang de
  echo "$(date '+%d.%m. %H:%M') recording English"
  "$PY" -W ignore tools/generate_audio.py --lang en $english_force
  echo "$(date '+%d.%m. %H:%M') finished"
} >> "$LOG" 2>&1
