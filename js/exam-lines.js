// Everything the examiner says during the signal flow exam on the desk: the exam questions, word for word from the
// marking sheet, and the result at the end. No instructions, hints or warnings: faults are scored silently. One line per recording:
// [file name, words on screen, how to say it (optional)]. The third part is only for the recording
// (e.g. "D A W" so the letters are spoken, "..." for a pause).
// tools/voices.py reads this file to make audio/exam/<file name>.mp3 with ElevenLabs; js/voice.js plays them,
// falling back to the browser's own voice for any line without a recording.
// The desk (desk.html) finds a line by its exact words, so if you change the words here, change them on the desk too,
// then remake the recording:
//   python3 tools/voices.py --lines js/exam-lines.js --out audio/exam --voice VOICE_ID --only <file name> --force
// Keep this list valid JSON between the brackets (double quotes, no trailing comma): the script reads it as JSON.

export const LINES = [
  ["exam-start", "The signal flow exam. Nine questions. Question one. Mic on a boom stand, patched to Input X. Headphones for the musician.", "The signal flow exam. Nine questions. ... Question one. Mic on a boom stand, patched to input X. Headphones for the musician."],
  ["exam-q1", "Question one. Mic on a boom stand, patched to Input X. Headphones for the musician.", "Question one. Mic on a boom stand, patched to input X. Headphones for the musician."],
  ["exam-q2", "Question two. Mic signal into the console and on to the DAW. Meter off-bus.", "Question two. Mic signal into the console and on to the D A W. Meter off-bus."],
  ["exam-q3", "Question three. New DAW project, mono track. Meter the input. Return it to channel 5. Meter off-tape.", "Question three. New D A W project, mono track. Meter the input. Return it to channel five. Meter off-tape."],
  ["exam-q4", "Question four. Off-tape signal to the MIX bus. Meter and monitor it.", "Question four. Off-tape signal to the mix bus. Meter and monitor it."],
  ["exam-q5", "Question five. Stereo cue mix with the mic signal to the live room. Meter and monitor it."],
  ["exam-q6", "Question six. DAW click to the cue mix only. Meter and monitor the cue.", "Question six. D A W click to the cue mix only. Meter and monitor the cue."],
  ["exam-q7", "Question seven. Record at least one pass while confidence monitoring."],
  ["exam-q8", "Question eight. Save and close. Neutralise the console."],
  ["exam-q9", "Question nine. Pack up the live room."],
  ["exam-end-clean", "Every simulator block is right. Well done.", "Every simulator block is right. ... Well done!"],
  ["exam-end-pass", "You passed. Your tutor will mark the rest.", "You passed! Your tutor will mark the rest."],
  ["exam-end-fail", "Not this time. Look at the blocks you missed, then try again."]
];
