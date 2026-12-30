# Security and privacy

Report security issues through [private vulnerability reporting](https://github.com/0xpili/forma-sp12/security/advisories/new). Please include your browser, OS, version of Forma and steps to reproduce with synthetic data. Keep personal recordings and project backups out of public issues.

## Data handling

- The app synthesizes its own sounds and processes audio in your browser. It does not include telemetry or an upload service. The local development server binds to IPv4 loopback and serves an explicit list of app files.
- Sample requests microphone access. Stop & use sample keeps the result. Discard or closing the recording dialog releases the mic without adding the recording to the pad.
- Local autosave stores the current project in IndexedDB. Other pages on the same origin may access this storage. Use a dedicated origin for hosting. Clear site data to remove stored projects. A browser may also evict them, so keep backups.
- Project backups contain full imported clips and microphone recordings, even if trimmed or covered by a synth. They are unencrypted. Use WAV export to share a mix instead.
- Use trusted files. The browser decodes audio before Forma trims it to 30 seconds. A compressed file can require considerably more memory than its size on disk. Very large projects may perform poorly on mobile.
- The single-file build uses a content security policy with script and style hashes. Rebuild after changing the source. A hash inside the file does not authenticate the download. Obtain builds from this repository's releases.
