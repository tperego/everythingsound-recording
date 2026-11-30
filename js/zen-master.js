// Maestro Zen, the same Master as in Music Theory: the figure, his slow low voice and his few heavy words.

import { store } from './util.js?v=202611301409';
import { LINES } from './zen-lines.js?v=202611301409';
import { hush, makeVoice } from './voice.js?v=202611301409';

export const MASTER_SVG = `<svg viewBox="0 0 160 160" role="img" aria-label="Maestro Zen">
  <circle class="zm-aura" cx="80" cy="78" r="70"/>
  <path class="zm-robe" d="M20 150 C 24 104, 50 88, 80 88 C 110 88, 136 104, 140 150 Z"/>
  <path class="zm-robe-fold" d="M80 92 L 66 150 M80 92 L 98 150"/>
  <ellipse class="zm-hands" cx="80" cy="128" rx="20" ry="7"/>
  <circle class="zm-head" cx="80" cy="58" r="26"/>
  <ellipse class="zm-ear" cx="54" cy="60" rx="4" ry="7"/><ellipse class="zm-ear" cx="106" cy="60" rx="4" ry="7"/>
  <path class="zm-brow" d="M62 50 q 8 -6 15 0 M83 50 q 7 -6 15 0"/>
  <path class="zm-brow-long" d="M62 50 q -8 2 -12 12 M98 50 q 8 2 12 12"/>
  <path class="zm-eye" d="M65 58 q 6 4 11 0 M84 58 q 6 4 11 0"/>
  <path class="zm-beard" d="M62 70 C 64 96, 96 96, 98 70 C 92 80, 68 80, 62 70 Z"/>
  <path class="zm-moustache" d="M68 70 q 12 -6 24 0"/>
  <ellipse class="zm-mouth" cx="80" cy="76" rx="4" ry="1"/>
</svg>`;

export const voiceOn = () => store.get('es.zen.voice', true);
export const setVoice = (on) => { store.set('es.zen.voice', on); if (!on) hush(); };

// His recorded voice (audio/zen, made by tools/voices.py from js/zen-lines.js), downloaded as soon as a Zen page opens.
export const ZEN_VOICE = makeVoice({ dir: 'audio/zen', lines: LINES, first: ['zen-intro', 'zen-locked', 'zen-pass-1', 'zen-wrong-01'],
  synth: { pitch: 0.1, rate: 0.72, prefer: /daniel|fred|alex|male|google uk english male|arthur|aaron|ralph/i } });

/** The Master speaks: words in the bubble and, if allowed, his voice. */
export function say(master, words, text) {
  ZEN_VOICE.load();
  words.textContent = text;
  words.classList.remove('in'); void words.offsetWidth; words.classList.add('in');
  master.classList.add('speaking');
  const stop = () => master.classList.remove('speaking');
  if (voiceOn()) ZEN_VOICE.say(text, stop);
  else setTimeout(stop, 400 + text.length * 45);
}

const ids = (prefix) => LINES.filter(([id]) => id.startsWith(prefix)).map(([, w]) => w);
const line = (id) => LINES.find(([i]) => i === id)[1];
export const pick = (a) => a[Math.floor(Math.random() * a.length)];
export const WRONG = ids('zen-wrong-');
export const PASSED = ids('zen-pass-');
export const INTRO = line('zen-intro');
export const LOCKED = line('zen-locked');
export const WON = line('zen-won');
