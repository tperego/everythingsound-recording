// Everything the examiner says during the signal flow exam on the desk, one line per recording:
// [file name, words on screen, how to say it (optional)]. The third part is only for the recording
// (e.g. "D A W" so the letters are spoken, "..." for a pause).
// tools/voices.py reads this file to make audio/exam/<file name>.mp3 with ElevenLabs; js/voice.js plays them,
// falling back to the browser's own voice for any line without a recording.
// The desk (desk.html) finds a line by its exact words, so if you change the words here, change them on the desk too,
// then remake the recording:
//   python3 tools/voices.py --lines js/exam-lines.js --out audio/exam --voice VOICE_ID --only <file name> --force
// Keep this list valid JSON between the brackets (double quotes, no trailing comma): the script reads it as JSON.

export const LINES = [
  ["exam-start", "Nine questions. Work from the source, one step at a time. Start with question one: the stand.", "Nine questions. Work from the source, one step at a time. ... Start with question one: the stand."],
  ["exam-q1", "Question one. Set up the boom stand and the mic, plug it in at Input X, and get the headphones to the musician."],
  ["exam-q2", "Question two. Bring the mic into the console and on to the DAW. Phantom power first, then the gain.", "Question two. Bring the mic into the console, and on to the D A W. Phantom power first. Then the gain."],
  ["exam-q3", "Question three. A new session in the DAW, a mono track on input one, and give it a proper name.", "Question three. A new session in the D A W, a mono track on input one, and give it a proper name."],
  ["exam-q4", "Question four. Return the DAW on channel five, on the MIX bus. Listen to what comes back, not to what you send.", "Question four. Return the D A W on channel five, on the mix bus. Listen to what comes BACK, not to what you send."],
  ["exam-q5", "Question five. Build the singer's cue mix, and check it with AFL before it reaches their headphones.", "Question five. Build the singer's cue mix, and check it with A F L before it reaches their headphones."],
  ["exam-q6", "Question six. A click from the DAW on a free channel. In the cue only, never on the MIX bus.", "Question six. A click from the D A W, on a free channel. In the cue only. Never on the mix bus."],
  ["exam-q7", "Question seven. Record at least one pass while you monitor off-tape."],
  ["exam-q8", "Question eight. Save and close the session, speakers down, phantom power off, every control back to zero, headphone amp off.", "Question eight. Save and close the session. Speakers down, phantom power off, every control back to zero, headphone amp off."],
  ["exam-q9", "Question nine. Mic back in its box first, then the shockmount. Fold the stand, coil the cable and put the headphones away."],
  ["exam-fault-plug48", "Careful: phantom power was on when you plugged in. Switch it off before you connect a mic.", "Careful! Phantom power was ON when you plugged in. Switch it off before you connect a mic."],
  ["exam-fault-unplug48", "You unplugged with phantom power still on. Switch it off first, then disconnect."],
  ["exam-fault-p48spk", "The speakers were up when the phantom power changed. Bring the speakers down first."],
  ["exam-fault-loop", "That's a feedback loop. Take out the last cable you patched."],
  ["exam-fault-p48late", "Phantom power went on after the gain. Power first, then gain."],
  ["exam-fault-clip", "The preamp is clipping. Bring the gain down."],
  ["exam-unsaved", "You closed the session without saving. That take is lost."],
  ["exam-end-clean", "Every simulator block is right. Well done.", "Every simulator block is right. ... Well done!"],
  ["exam-end-pass", "You passed. Your tutor will mark the rest.", "You passed! Your tutor will mark the rest."],
  ["exam-end-fail", "Not this time. Look at the blocks you missed, then try again."]
];
