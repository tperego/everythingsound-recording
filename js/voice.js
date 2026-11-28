// Recorded voices (Maestro Zen, the examiner): the same idea as the Music Theory Zen page.
// Each voice has a lines file ([id, words, how to say it]) and a folder audio/<voice>/ with <id>.mp3 and manifest.json
// (made by tools/voices.py). When the page opens, every recording is downloaded and decoded in the background, so a
// line starts the moment it is needed, through Web Audio. A line with no recording uses the browser's own voice.
// The desk loads this file with import(); it has no imports of its own so it works there too.

let ctx = null;
const engine = () => {
  if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { ctx = null; } }
  return ctx;
};
let pending = null; // a line asked for before the browser allowed sound: it plays on the first tap or key
const unlock = () => {
  const p = pending; pending = null;
  const fresh = p && Date.now() - p.at < 30000;
  if (fresh && p.synth) { p.play(); return; } // the browser's voice must start inside the tap itself
  const c = engine(); if (!c) return;
  c.resume().then(() => { if (fresh) p.play(); }).catch(() => {});
};
['pointerdown', 'keydown'].forEach((e) => window.addEventListener(e, unlock, { capture: true, passive: true }));

let current = null; // what is playing now, of any voice
export function hush() {
  if (current) { try { current.stop(); } catch { /* already stopped */ } current = null; }
  pending = null;
  try { window.speechSynthesis?.cancel(); } catch { /* no speech */ }
}

/**
 * A voice. dir: its audio folder ('audio/zen'). lines: its LINES. first: ids to download first.
 * synth: how the browser's voice should sound when there is no recording {pitch, rate, prefer: RegExp of voice names}.
 */
export function makeVoice({ dir, lines, first = [], synth = {} }) {
  const words = new Map(lines.map((l) => [l[0], l[1]]));
  const byText = new Map(lines.map((l) => [l[1], l[0]]));
  const buffers = new Map(); // id -> decoded sound
  const urls = new Map(); // id -> object URL (when Web Audio can't decode)
  let recorded = new Set();
  let started = false;
  const jobs = new Map(); // id -> promise of its download

  const load = () => {
    if (started) return ready_; started = true;
    ready_ = fetch(`${dir}/manifest.json`, { cache: 'no-cache' }).then((r) => (r.ok ? r.json() : [])).catch(() => [])
      .then(async (list) => {
        recorded = new Set(list);
        const order = [...first.filter((id) => recorded.has(id)), ...list.filter((id) => !first.includes(id))];
        for (const id of order) {
          const job = (async () => {
            try {
              const r = await fetch(`${dir}/${id}.mp3`); if (!r.ok) return;
              const data = await r.arrayBuffer();
              urls.set(id, URL.createObjectURL(new Blob([data], { type: 'audio/mpeg' })));
              const c = engine();
              if (c) buffers.set(id, await c.decodeAudioData(data.slice(0)).catch(() => null));
            } catch { /* it streams from the site when needed */ }
          })();
          jobs.set(id, job);
          await job;
        }
      });
    return ready_;
  };
  let ready_ = Promise.resolve();

  const browserVoice = () => {
    const vs = (window.speechSynthesis?.getVoices() || []).filter((v) => /^en/i.test(v.lang));
    return (synth.prefer && vs.find((v) => synth.prefer.test(v.name))) || vs[0] || null;
  };
  function speakSynth(text, stop) {
    if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) { setTimeout(stop, 400 + text.length * 45); return; }
    // Before the first tap or key on this page the browser stays silent: keep the line for that first tap.
    if (navigator.userActivation && !navigator.userActivation.hasBeenActive) { pending = { play: () => speakSynth(text, stop), at: Date.now(), synth: true }; setTimeout(stop, 400 + text.length * 45); return; }
    const u = new SpeechSynthesisUtterance(text);
    u.pitch = synth.pitch ?? 1; u.rate = synth.rate ?? 1;
    const v = browserVoice(); if (v) u.voice = v;
    u.onend = stop; u.onerror = stop;
    speechSynthesis.speak(u);
    current = { stop: () => speechSynthesis.cancel() };
    setTimeout(stop, 800 + text.length * 90); // in case the browser never says it ended
  }

  /** Wait (up to ms) until a line's recording is downloaded, so the first words of a page start at once. */
  async function ready(idOrText, ms = 1500) {
    const id = words.has(idOrText) ? idOrText : byText.get(idOrText);
    const until = Date.now() + ms, left = () => Math.max(0, until - Date.now());
    load();
    await Promise.race([ready_, new Promise((r) => setTimeout(r, left()))]);
    if (!id || !recorded.has(id) || buffers.has(id)) return;
    while (!jobs.has(id) && left() > 0) await new Promise((r) => setTimeout(r, 50));
    await Promise.race([jobs.get(id), new Promise((r) => setTimeout(r, left()))]);
  }

  /** Say a line, by id or by its exact words. onStop runs when it has finished. */
  function say(idOrText, onStop = () => {}) {
    const id = words.has(idOrText) ? idOrText : byText.get(idOrText);
    const text = id ? words.get(id) : idOrText;
    let done = false; const stop = () => { if (!done) { done = true; onStop(); } };
    hush();
    const c = engine(), buf = id && buffers.get(id);
    if (buf && c) {
      const play = () => {
        const src = c.createBufferSource(); src.buffer = buf; src.connect(c.destination);
        src.onended = stop; src.start(); current = { stop: () => src.stop() };
      };
      if (c.state === 'running') play();
      else c.resume().then(() => { if (c.state === 'running') play(); else { pending = { play, at: Date.now() }; } }).catch(() => { pending = { play, at: Date.now() }; });
      setTimeout(() => { if (!current) stop(); }, 8000);
      return;
    }
    if (id && recorded.has(id)) { // not decoded (yet): play the file directly
      const a = new Audio(urls.get(id) || `${dir}/${id}.mp3`);
      a.onended = stop; a.onerror = () => speakSynth(text, stop);
      current = { stop: () => a.pause() };
      a.play().catch(() => stop());
      return;
    }
    speakSynth(text, stop);
  }

  return { say, load, ready, has: (idOrText) => words.has(idOrText) || byText.has(idOrText), words };
}
