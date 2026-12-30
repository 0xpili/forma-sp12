# Forma SP-12 • design plan

The first sound should take one press. Put a playable synthesized kit and a starter drum pattern in memory before the first gesture. Keep the selected pad, waveform and its steps visible together. Use letter positions that match a physical keyboard. Give each voice a distinct silhouette and give active steps a second cue besides color.

## Workflow research

- [EP–133 getting started](https://teenage.engineering/guides/ep-133/get-started) connects tapping, sampling, overdubbing and committing variations. Give four patterns independent notes with a shared kit, copy and undo. Separate the mic from transport record so a player can tell what will be captured.
- [Move manual](https://www.ableton.com/en/move/manual/) describes both real-time entry and step editing. Let users switch between them during playback. Snap to the closest swung sixteenth. Keep recording explicit. Provide a click for empty loops.
- [Two clocks](https://web.dev/articles/audio-scheduling) motivates scheduling against Web Audio time ahead of the screen. Use short overlapping lookahead windows, immediate live hits and separate visual feedback. Stop on backgrounding and resume audio on gestures after [interruptions](https://developer.mozilla.org/en-US/docs/Web/API/BaseAudioContext/state).
- [Multi-touch](https://developer.mozilla.org/en-US/docs/Web/API/Pointer_events/Multi-touch_interaction) and [WCAG target sizing](https://www.w3.org/TR/WCAG22/#target-size-enhanced) inform pointer-down playback, native keyboard controls and generous targets. On phones put performance and sequencing first and wrap steps into two rows. Allow page zoom and scrolling outside the playing surfaces.
- [Media capture](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia) requires permission and a secure context. Ask only after a deliberate request. [Browser storage](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API/Basic_Terminology) can be cleared. Keep audio on device, offer portable backups and render a WAV independently of real-time timing.

## Build and verification

1. Separate deterministic voice synthesis, buffer playback, timing and rendering from the panel.
2. Wire pads, trim, parameters, swing, pattern edits, history, import and sampling to one project model.
3. Verify timing math, live interaction, project restore and export. Inspect desktop, tablet and phone dimensions. Physical latency, mic routing and multi-finger play need real device testing.
