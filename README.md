# Forma SP-12

A self-contained, 12-pad sampler and synthesizer for modern browsers. The kit is synthesized locally. No accounts, CDN, tracking or runtime dependencies.

Download [Forma.html](https://github.com/0xpili/forma-sp12/releases/latest/download/Forma.html) and open it in a browser. Press Space for the starter groove or play the pads directly. For development, run `npm start` with Node 22 or later and visit http://127.0.0.1:8123. To use a phone or tablet, serve the static files over HTTPS. Microphone capture requires a secure context and browser permission.

![Forma SP-12 showing the Studio kit and kick sequencer](docs/forma.png)

## Choose your sounds

- **Sounds** lets you preview 36 original synthesized one-shots. Tap a sound, then assign it to your selected pad. Load Studio, Circuit or Dusk to change the other factory sounds together. Loading a kit resets their edits and keeps recorded, imported and synth pads.
- **Synth** switches the current pad to an oscillator. Pick sine, triangle, saw or square, then choose a note from C3 to B3. Pitch shifts up or down two octaves. Set attack, decay, volume and filter with the controls below. Tap the sound name to listen. Assign different notes to different pads to play chords or sequence a melody. Press Synth again to return to your sample. Pitch, filter and volume are shared.
- The kit menu opens your project options. Backups include the original audio on every pad, including trimmed portions and samples hidden under synths. See [security and privacy](SECURITY.md) before sharing.

## Make a beat

- Play **Q W E R**, **A S D F**, **Z X C V** or tap the pads. Hold Shift to select silently.
- Each pad has its own row of 16 steps. Toggle a step to add or remove a hit. **Space** starts and stops. **B** toggles quantized overdub. The settings button enables a click.
- Switch patterns with **1–4**. The pattern menu copies the current bar to another slot. All four patterns share sounds and tempo. **Cmd/Ctrl Z** restores up to 32 edits.
- Select a pad and choose Import, drop audio onto a pad, or choose Sample to record. Imports accept browser-decodable audio up to 32 MB and keep the first 30 seconds. Recording stops after 30 seconds. Projects store stereo 16-bit PCM at 44.1 kHz.
- Drag the waveform edges to trim. Tap the sound name above the waveform to preview without recording a step. Drag a knob upward or right to increase it. Double-click to reset. Use Tab, Enter and the arrow keys for precise editing. Press **?** for help or **Esc** to stop.
- The kit menu exports a stereo one-bar WAV or a portable .forma project. Export renders two passes and keeps the second, so very long tails can differ from continuous playback. Local autosave uses IndexedDB when available and depends on the browser and origin. Download backups before clearing site data or moving devices.

## Contributing

Read [the design notes and source research](DESIGN.md). Edit index.html, style.css and the JavaScript modules. Run `npm test` and `npm run build` with Node 22 or later. The build script combines this project's named module imports into Forma.html. Keep the generated file in sync. Check narrow screens, keyboard navigation, simultaneous touch, recording permission denial, audio export and reload before releasing.

MIT licensed. Only distribute samples you have the right to share.

## Browser verification

With npm start running, Chrome installed and playwright-core available (npm install --no-save --package-lock=false playwright-core), run `node browser-test.cjs`. The test uses an isolated browser profile and simulated microphone. Set CHROME_BIN to choose another Chromium executable.
