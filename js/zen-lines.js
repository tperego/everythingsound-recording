// Everything Maestro Zen says in the Recording course, one line per recording: [file name, words on screen, how to say it (optional)].
// The third part is only for the recording, e.g. CAPITALS for a stressed word, "..." for a pause, or words spelt out ("forty-eight volts").
// tools/voices.py reads this file to make audio/zen/<file name>.mp3 with ElevenLabs; js/voice.js plays them,
// falling back to the browser's own voice for any line without a recording.
// The lesson page (js/zen-master.js) and the desk (desk.html) find a line by its exact words, so if you change
// the words here, change them in the same place there too, then remake the recording:
//   python3 tools/voices.py --lines js/zen-lines.js --out audio/zen --voice VOICE_ID --only <file name> --force
// Keep this list valid JSON between the brackets (double quotes, no trailing comma): the script reads it as JSON.

export const LINES = [
  ["zen-intro", "Three gates. No hints. One mistake, and the gate closes.", "Three gates. No hints. ... One mistake, and the gate CLOSES."],
  ["zen-locked", "The cup is not yet full. Finish every exercise. Then come."],
  ["zen-won", "There is nothing left for me to teach you. Go. Record someone else.", "There is nothing left for me to teach you. ... Go. Record someone ELSE."],
  ["zen-pass-1", "Good. Do not smile yet.", "Good. ... Do NOT smile yet."],
  ["zen-pass-2", "The gate opens. Breathe."],
  ["zen-pass-3", "Acceptable. The next gate is heavier.", "Acceptable. ... The next gate is HEAVIER."],
  ["zen-wrong-01", "No."],
  ["zen-wrong-02", "Hmm. No.", "Hmm. ... No."],
  ["zen-wrong-03", "Still more to learn. Much more.", "Still more to learn. MUCH more."],
  ["zen-wrong-04", "The cable remembers. So do I.", "The cable remembers. ... So do I."],
  ["zen-wrong-05", "Forty-eight volts. Zero patience.", "Forty-eight volts. ... ZERO patience."],
  ["zen-wrong-06", "You listened to what you sent. Listen to what returns.", "You listened to what you SENT. Listen to what RETURNS."],
  ["zen-wrong-07", "Silence would have been more correct.", "Silence. Would have been. More correct."],
  ["zen-wrong-08", "Even the click is disappointed.", "Even the CLICK. Is disappointed."],
  ["zen-wrong-09", "Your ears are open. Your mind is on holiday.", "Your ears are open. Your mind... is on HOLIDAY."],
  ["zen-wrong-10", "Empty your cup. Then come back.", "Empty your cup. THEN come back."],
  ["zen-wrong-11", "Fall seven times. Patch it right the eighth.", "Fall seven times. Patch it RIGHT... the eighth."],
  ["zen-wrong-12", "Wrong. But wrong with conviction. That is something.", "Wrong. But wrong with CONVICTION. That is... something."],
  ["zen-gate-1", "Someone sat here before you. Five things are wrong. Find them. In silence.", "Someone sat here before you. FIVE things are wrong. Find them. ... In silence."],
  ["zen-gate-2", "The singer cannot see you. Only hear you. Be worthy of their ears.", "The singer cannot see you. Only HEAR you. ... Be worthy of their ears."],
  ["zen-gate-3", "Everything is zero. One take. Then leave the room as you found it.", "Everything is zero. ONE take. ... Then leave the room as you found it."],
  ["zen-gate-2-lost", "The click is in the mix. Your mix is now a metronome. The gate closes.", "The click is in the mix. Your mix is now... a METRONOME. The gate closes."],
  ["zen-gate-3-lost", "One take. You spent it on a metronome. The gate closes.", "One take. You spent it... on a METRONOME. The gate closes."],
  ["zen-task", "Read. Then do exactly that. Nothing more.", "Read. ... Then do EXACTLY that. Nothing more."],
  ["zen-task-done", "Good. Close the desk. Walk on.", "Good. ... Close the desk. Walk on."],
  ["zen-fault-plug48", "No. Forty-eight volts, then the cable? The capsule forgives nothing. Power off. Then connect.", "No. Forty-eight volts... THEN the cable? The capsule forgives nothing. Power off. Then connect."],
  ["zen-fault-unplug48", "You pulled it live. That crack was carelessness. Power off. Then disconnect.", "You pulled it LIVE. That crack... was carelessness. Power off. Then disconnect."],
  ["zen-fault-p48spk", "The speakers were open. The cones felt it. Speakers down first. Always.", "The speakers were open. The cones FELT it. Speakers down first. ... Always."],
  ["zen-fault-loop", "Feedback. The signal eats its own tail. Pull the last cable.", "Feedback. The signal eats its own TAIL. Pull the last cable."],
  ["zen-fault-p48late", "Gain, then power. Backwards. The preamp shouted.", "Gain, then power. BACKWARDS. ... The preamp shouted."],
  ["zen-fault-clip", "Red. You were not listening.", "Red. ... You were not LISTENING."],
  ["zen-unsaved", "You closed it without saving. The take is gone. So is the singer's patience.", "You closed it without saving. The take is GONE. ... So is the singer's patience."],
  ["zen-bad-plug48", "The mic was plugged in with 48V on: that can damage a condenser. Unplug, switch 48V off, and plug in again.", "The mic was plugged in with forty-eight volts on. That can damage a condenser. Unplug. Switch the forty-eight volts off. And plug in again."],
  ["zen-bad-late48", "48V went on after the gain was up: a thump straight into the speakers. Turn the gain right down, switch 48V off, and start again.", "Forty-eight volts went on AFTER the gain was up. A thump, straight into the speakers. Turn the gain right down. Switch the forty-eight volts off. And start again."],
  ["zen-bad-click", "The click is on the MIX bus: it would end up in the mix. Take MIX off on its channel.", "The click is on the mix bus. It would end up in the mix. Take MIX off, on its channel."]
];
