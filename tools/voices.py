#!/usr/bin/env python3
"""Make a recorded voice for the Recording course with ElevenLabs: one MP3 per line of a lines file, plus manifest.json.

Two voices, each with its own lines file and audio folder:
  Maestro Zen (the final recording challenge):   --lines js/zen-lines.js   --out audio/zen
  The signal flow examiner (younger, female):    --lines js/exam-lines.js  --out audio/exam

Your API key stays on your computer: the script reads it only from the ELEVENLABS_API_KEY environment variable
and never writes it anywhere. Nothing else is needed (Python's standard library only).

    export ELEVENLABS_API_KEY=...         # from elevenlabs.io → Developers → API keys (this terminal only)

    # hear one line first (written as <out>/_try.mp3, never published)
    python3 tools/voices.py --lines js/zen-lines.js  --out audio/zen  --voice ZEN_VOICE_ID  --try zen-intro
    python3 tools/voices.py --lines js/exam-lines.js --out audio/exam --voice EXAM_VOICE_ID --try exam-q1 --preset exam

    # every line not made yet
    python3 tools/voices.py --lines js/zen-lines.js  --out audio/zen  --voice ZEN_VOICE_ID
    python3 tools/voices.py --lines js/exam-lines.js --out audio/exam --voice EXAM_VOICE_ID --preset exam

    # remake one line after changing it
    python3 tools/voices.py --lines js/zen-lines.js --out audio/zen --voice ZEN_VOICE_ID --only zen-won --force

--preset zen (default) is slow, steady and grave; --preset exam is calm, flat and a little bored, like her thousandth exam. Any of
--stability, --similarity, --style and --speed overrides the preset. Lines that already have a file are
skipped unless you pass --force. <out>/manifest.json lists the recordings that exist; the pages play those
and use the browser's voice for the rest.
"""

import argparse
import json
import os
import re
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PRESETS = {
    'zen': {'stability': 0.6, 'similarity': 0.8, 'style': 0.15, 'speed': 0.85},
    'exam': {'stability': 0.78, 'similarity': 0.8, 'style': 0.0, 'speed': 0.97},  # calm, flat, a little bored
}
API = 'https://api.elevenlabs.io/v1/text-to-speech/{voice}?output_format=mp3_44100_128'


def read_lines(lines_js):
    src = lines_js.read_text(encoding='utf-8')
    m = re.search(r'export const LINES = (\[.*?\n\]);', src, re.S)
    if not m:
        sys.exit(f'Could not find LINES in {lines_js}')
    return json.loads(m.group(1))


def write_manifest(out):
    names = sorted(p.stem for p in out.glob('*.mp3') if not p.stem.startswith('_'))
    (out / 'manifest.json').write_text(json.dumps(names, indent=1) + '\n', encoding='utf-8')
    return names


def speak(key, voice, text, args):
    body = {
        'text': text,
        'model_id': args.model,
        'voice_settings': {
            'stability': args.stability,
            'similarity_boost': args.similarity,
            'style': args.style,
            'use_speaker_boost': True,
            'speed': args.speed,
        },
    }
    req = urllib.request.Request(API.format(voice=voice), data=json.dumps(body).encode('utf-8'), method='POST',
                                 headers={'xi-api-key': key, 'Content-Type': 'application/json', 'Accept': 'audio/mpeg'})
    with urllib.request.urlopen(req, timeout=120) as r:
        return r.read()


def explain(e, what):
    """ElevenLabs' own reason for an error, in plain words."""
    detail = e.read().decode('utf-8', 'replace')[:400]
    hint = ''
    if e.code == 401:
        if 'missing_permissions' in detail or 'permission' in detail.lower():
            hint = 'The key is missing a permission: in ElevenLabs → Developers → API Keys, edit it and allow Text to Speech (and Voices: read).'
        else:
            hint = 'ElevenLabs did not accept the key. Set it again (it starts with sk_), or make a new one.'
    elif e.code == 404 or 'voice_not_found' in detail:
        hint = 'That voice ID was not found. Copy it again from My Voices → ⋯ → Copy voice ID.'
    elif e.code in (402, 403) or 'quota' in detail.lower():
        hint = 'Not enough credits or the plan does not allow this. Check your plan and the key\'s credit limit.'
    return f'ElevenLabs said {e.code} for {what}: {detail}' + (f'\n→ {hint}' if hint else '')


def main():
    ap = argparse.ArgumentParser(description="Make a recorded voice for the Recording course with ElevenLabs.")
    ap.add_argument('--lines', required=True, help='the lines file, e.g. js/zen-lines.js or js/exam-lines.js')
    ap.add_argument('--out', required=True, help='the audio folder for this voice, e.g. audio/zen or audio/exam')
    ap.add_argument('--voice', required=True, help='ElevenLabs voice ID (My Voices → ⋯ → Copy voice ID)')
    ap.add_argument('--preset', choices=sorted(PRESETS), default='zen', help='voice settings to start from')
    ap.add_argument('--only', nargs='*', help='only these lines, e.g. zen-won zen-wrong-03')
    ap.add_argument('--try', dest='trial', help='make one line as <out>/_try.mp3, to hear a voice before making them all')
    ap.add_argument('--force', action='store_true', help='remake lines that already have a file')
    ap.add_argument('--model', default='eleven_multilingual_v2')
    ap.add_argument('--stability', type=float, default=None, help='higher = calmer and steadier (0–1)')
    ap.add_argument('--similarity', type=float, default=None, help='how close to the original voice (0–1)')
    ap.add_argument('--style', type=float, default=None, help='more drama, a little slower to make (0–1)')
    ap.add_argument('--speed', type=float, default=None, help='below 1 is slower; the Master takes his time')
    args = ap.parse_args()
    for k, v in PRESETS[args.preset].items():
        if getattr(args, k) is None:
            setattr(args, k, v)
    lines_js = (ROOT / args.lines) if not Path(args.lines).is_absolute() else Path(args.lines)
    out = (ROOT / args.out) if not Path(args.out).is_absolute() else Path(args.out)
    if not lines_js.exists():
        sys.exit(f'No lines file at {lines_js}')

    key = os.environ.get('ELEVENLABS_API_KEY', '').strip()
    if not key:
        sys.exit('Set your key first, in this terminal only:  export ELEVENLABS_API_KEY=...')
    if not args.voice:
        sys.exit('Choose a voice:  --voice VOICE_ID  (from My Voices in ElevenLabs)')
    if not key.startswith('sk_'):
        print('Note: ElevenLabs keys usually start with sk_. If you pasted the voice ID as the key, set the key again:')
        print('  read -s -p "Paste the key, then press Enter: " ELEVENLABS_API_KEY && export ELEVENLABS_API_KEY && echo')
    if args.voice == key:
        sys.exit('The voice ID and the key are the same text: set the key again (see the line above).')

    lines = read_lines(lines_js)
    # A line can have a third part: how to say it (emphasis, pauses), when that differs from the words on screen.
    spoken = {l[0]: (l[2] if len(l) > 2 and l[2] else l[1]) for l in lines}
    words = spoken
    out.mkdir(parents=True, exist_ok=True)

    if args.trial:
        if args.trial not in words:
            sys.exit(f'No line called {args.trial}. Lines: {", ".join(words)}')
        try:
            (out / '_try.mp3').write_bytes(speak(key, args.voice, words[args.trial], args))
        except urllib.error.HTTPError as e:
            sys.exit(explain(e, args.trial))
        except urllib.error.URLError as e:
            sys.exit(f'Could not reach ElevenLabs: {e.reason}')
        print(f'Made {args.out}/_try.mp3: "{words[args.trial]}". Listen, then run again without --try. (_try.mp3 is never published.)')
        return

    todo = [(l[0], spoken[l[0]]) for l in lines if (not args.only or l[0] in args.only)]
    unknown = set(args.only or []) - set(words)
    if unknown:
        sys.exit(f'No line called {", ".join(sorted(unknown))}.')
    made = 0
    for i, text in todo:
        f = out / f'{i}.mp3'
        if f.exists() and not args.force:
            print(f'  skip  {i} (already made; --force to remake)')
            continue
        for attempt in range(3):
            try:
                f.write_bytes(speak(key, args.voice, text, args))
                made += 1
                print(f'  made  {i}: {text}')
                break
            except urllib.error.HTTPError as e:
                if e.code == 429 and attempt < 2:
                    time.sleep(5 * (attempt + 1))
                    continue
                write_manifest(out)
                sys.exit(explain(e, i))
            except urllib.error.URLError as e:
                write_manifest(out)
                sys.exit(f'Could not reach ElevenLabs: {e.reason}')
    names = write_manifest(out)
    print(f'Done: {made} made, {len(names)} of {len(lines)} lines have a recording. Tell Claude to publish them.')


if __name__ == '__main__':
    main()
