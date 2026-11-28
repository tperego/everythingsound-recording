#!/bin/bash
# Make one voice for the Recording course, step by step:
#   bash tools/make-voice.sh exam VOICE_ID     (the signal flow examiner)
#   bash tools/make-voice.sh zen  VOICE_ID     (Maestro Zen)
#   bash tools/make-voice.sh exam VOICE_ID exam-hint-q1 exam-hint-q2   (remake only these lines, then play them)
# It asks for your ElevenLabs key (hidden, kept only while this script runs), makes one test line and plays it,
# then asks before making all the lines (it remakes every line, so a new voice replaces the old one). Run it from anywhere.
set -e
cd "$(dirname "$0")/.."
kind="$1"; voice="$2"; shift 2 || true; only=("$@")
case "$kind" in
  exam) lines=js/exam-lines.js; out=audio/exam; first=exam-q1; preset=exam ;;
  zen)  lines=js/zen-lines.js;  out=audio/zen;  first=zen-intro; preset=zen ;;
  *) echo "Use: bash tools/make-voice.sh exam|zen VOICE_ID"; exit 1 ;;
esac
[ -n "$voice" ] || { echo "Add the voice ID: bash tools/make-voice.sh $kind VOICE_ID"; exit 1; }

# Ask for the key until ElevenLabs accepts it, so a wrong paste never ends up typed at the normal prompt.
# A key that may only do Text to Speech is refused this request with "missing_permissions": it is still a valid key.
key_ok() { local r; r="$(curl -s -w ' HTTP%{http_code}' -H "xi-api-key: $ELEVENLABS_API_KEY" https://api.elevenlabs.io/v1/models)"
  case "$r" in *HTTP200) return 0 ;; *missing_permission*) return 0 ;; *) return 1 ;; esac; }
while true; do
  if [ -z "$ELEVENLABS_API_KEY" ]; then
    echo
    echo "  >>> Paste your ElevenLabs API key HERE (it starts with sk_), then press Enter."
    read -r -s -p "  >>> Nothing shows while you paste. Key: " ELEVENLABS_API_KEY
    echo
    ELEVENLABS_API_KEY="$(printf '%s' "$ELEVENLABS_API_KEY" | tr -d '[:space:]')"
  fi
  case "$ELEVENLABS_API_KEY" in
    sk_*) if key_ok; then echo "  Key accepted."; export ELEVENLABS_API_KEY; break; fi
          echo "  ElevenLabs did not accept that key. Copy it again from ElevenLabs (Developers > API Keys) and paste it here." ;;
    *) echo "  That is not an API key (a key starts with sk_). Copy the key from ElevenLabs and paste it here." ;;
  esac
  ELEVENLABS_API_KEY=""
done

if [ ${#only[@]} -gt 0 ]; then
  python3 tools/voices.py --lines "$lines" --out "$out" --voice "$voice" --preset "$preset" --only "${only[@]}" --force
  for id in "${only[@]}"; do echo "Playing $id"; afplay "$out/$id.mp3" || true; done
  echo; echo "All done. Go back to Claude and say done."; exit 0
fi

echo "Making a test line..."
python3 tools/voices.py --lines "$lines" --out "$out" --voice "$voice" --preset "$preset" --try "$first"
afplay "$out/_try.mp3" || open "$out/_try.mp3"

while true; do
  read -r -p "Make ALL the lines with this voice? y = yes, n = stop, a = play it again: " ans
  case "$ans" in
    a|A) afplay "$out/_try.mp3" || true ;;
    y|Y) python3 tools/voices.py --lines "$lines" --out "$out" --voice "$voice" --preset "$preset" --force; echo; echo "All done. Go back to Claude and say done."; break ;;
    *) echo "Stopped. Nothing else was made."; break ;;
  esac
done
