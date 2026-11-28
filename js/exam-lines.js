// Everything the examiner says during the signal flow exam on the desk: the exam questions, word for word from the
// marking sheet, a hint per question (only after 90 seconds without progress on it), and the result at the end.
// No other instructions or warnings: faults are scored silently. One line per recording:
// [file name, words on screen, how to say it (optional)]. The third part is only for the recording
// (e.g. "D A W" so the letters are spoken, "..." for a pause).
// tools/voices.py reads this file to make audio/exam/<file name>.mp3 with ElevenLabs; js/voice.js plays them,
// falling back to the browser's own voice for any line without a recording.
// The opening and question 1 have one line per possible Input X (wall boxes 1-4, 6-7), so she names the input picked.
// The desk (desk.html) finds a line by its exact words, so if you change the words here, change them on the desk too,
// then remake the recording:
//   python3 tools/voices.py --lines js/exam-lines.js --out audio/exam --voice VOICE_ID --only <file name> --force
// Keep this list valid JSON between the brackets (double quotes, no trailing comma): the script reads it as JSON.

export const LINES = [
  ["exam-start-in1", "The signal flow exam. Nine questions. Question one. Mic on a boom stand, patched to Input one. Headphones for the musician."],
  ["exam-start-in2", "The signal flow exam. Nine questions. Question one. Mic on a boom stand, patched to Input two. Headphones for the musician."],
  ["exam-start-in3", "The signal flow exam. Nine questions. Question one. Mic on a boom stand, patched to Input three. Headphones for the musician."],
  ["exam-start-in4", "The signal flow exam. Nine questions. Question one. Mic on a boom stand, patched to Input four. Headphones for the musician."],
  ["exam-start-in6", "The signal flow exam. Nine questions. Question one. Mic on a boom stand, patched to Input six. Headphones for the musician."],
  ["exam-start-in7", "The signal flow exam. Nine questions. Question one. Mic on a boom stand, patched to Input seven. Headphones for the musician."],
  ["exam-q1-in1", "Question one. Mic on a boom stand, patched to Input one. Headphones for the musician."],
  ["exam-q1-in2", "Question one. Mic on a boom stand, patched to Input two. Headphones for the musician."],
  ["exam-q1-in3", "Question one. Mic on a boom stand, patched to Input three. Headphones for the musician."],
  ["exam-q1-in4", "Question one. Mic on a boom stand, patched to Input four. Headphones for the musician."],
  ["exam-q1-in6", "Question one. Mic on a boom stand, patched to Input six. Headphones for the musician."],
  ["exam-q1-in7", "Question one. Mic on a boom stand, patched to Input seven. Headphones for the musician."],
  ["exam-q2", "Question two. Mic signal into the console and on to the DAW. Meter off-bus.", "Question two. Mic signal into the console and on to the D A W. Meter off-bus."],
  ["exam-q3", "Question three. New DAW project, mono track. Meter the input. Return it to channel 5. Meter off-tape.", "Question three. New D A W project, mono track. Meter the input. Return it to channel five. Meter off-tape."],
  ["exam-q4", "Question four. Off-tape signal to the MIX bus. Meter and monitor it.", "Question four. Off-tape signal to the mix bus. Meter and monitor it."],
  ["exam-q5", "Question five. Stereo cue mix with the mic signal to the live room. Meter and monitor it."],
  ["exam-q6", "Question six. DAW click to the cue mix only. Meter and monitor the cue.", "Question six. D A W click to the cue mix only. Meter and monitor the cue."],
  ["exam-q7", "Question seven. Record at least one pass while confidence monitoring."],
  ["exam-q8", "Question eight. Save and close. Neutralise the console."],
  ["exam-q9", "Question nine. Pack up the live room."],
  ["exam-hint-q1", "Hint. Live room tab: choose a stand and set it up (undo each knob before you move a joint), fit the shockmount, put the condenser mic in it, and patch it to the input named in the question: that wall box feeds the channel with the same number. Give the musician headphones: plug them in and switch the headphone amp on.", "Here is a hint. Live room tab: choose a stand and set it up (undo each knob before you move a joint), fit the shockmount, put the condenser mic in it, and patch it to the input named in the question: that wall box feeds the channel with the same number. Give the musician headphones: plug them in and switch the headphone amp on."],
  ["exam-hint-q2", "Hint. Bring the mic into its channel, the one with the same number as its input: choose the mic input, phantom power, and set the preamp so the channel meter reads −6 to +6 dB. Send it down the channel path to the REC bus with the fader at 0 dB, and meter it off-bus.", "Here is a hint. Bring the mic into its channel, the one with the same number as its input: choose the mic input, phantom power, and set the preamp so the channel meter reads minus six to plus six D B. Send it down the channel path to the record bus with the fader at zero D B, and meter it off-bus."],
  ["exam-hint-q3", "Hint. DAW tab: New session…, then New track… (one mono audio track) and name it. Set its input so you can meter the mic in the DAW. Send the track output to channel 5 and meter it there, off-tape.", "Here is a hint. D A W tab: New session, then New track (one mono audio track) and name it. Set its input so you can meter the mic in the D A W. Send the track output to channel five and meter it there, off-tape."],
  ["exam-hint-q4", "Hint. Put the off-tape signal (channel 5) on the MIX bus and meter it. Choose MIX as the control-room source, check its meter, and listen on the speakers.", "Here is a hint. Put the off-tape signal (channel five) on the mix bus and meter it. Choose MIX as the control-room source, check its meter, and listen on the speakers."],
  ["exam-hint-q5", "Hint. Build a stereo cue mix for the singer from the off-tape signal: pre-fader, send and master up. Meter the cue, check it in the control room with AFL, then raise the headphone levels so it reaches the cans.", "Here is a hint. Build a stereo cue mix for the singer from the off-tape signal: pre-fader, send and master up. Meter the cue, check it in the control room with A F L, then raise the headphone levels so it reaches the cans."],
  ["exam-hint-q6", "Hint. Create a click in the DAW and bring it back on a free channel. Send it to the cue mix only, never to the MIX bus. Meter it and listen to it in the control room.", "Here is a hint. Create a click in the D A W and bring it back on a free channel. Send it to the cue mix only, never to the mix bus. Meter it and listen to it in the control room."],
  ["exam-hint-q7", "Hint. Record at least one pass, monitoring off-tape on the MIX bus while you record.", "Here is a hint. Record at least one pass, monitoring off-tape on the mix bus while you record."],
  ["exam-hint-q8", "Hint. DAW tab: Save, then Close session. Mute the speakers, switch phantom power off, put every console control back where it started, and switch the headphone amp off.", "Here is a hint. D A W tab: Save, then Close session. Mute the speakers, switch phantom power off, put every console control back where it started, and switch the headphone amp off."],
  ["exam-hint-q9", "Hint. Live room tab: mic off the stand and into its box first, then the shockmount, fold the stand, coil the cable (unplugged) and put the headphones away.", "Here is a hint. Live room tab: mic off the stand and into its box first, then the shockmount, fold the stand, coil the cable (unplugged) and put the headphones away."],
  ["exam-end-clean", "Every simulator block is right. Well done."],
  ["exam-end-pass", "You passed. Your tutor will mark the rest."],
  ["exam-end-fail", "Not this time. Look at the blocks you missed, then try again."]
];
