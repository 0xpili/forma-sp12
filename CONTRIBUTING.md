# Contributing to Forma

Open an issue for a bug or proposed change, or fork the repo and submit a focused pull request against `main`. Please describe what a player will notice, the browser and device you tested, and any limitations. Send security issues privately as described in [SECURITY.md](SECURITY.md).

## Before opening a pull request

1. Use Node 22 or later. Run `npm start` and open http://127.0.0.1:8123.
2. Edit the source modules, CSS or index.html. Run `npm run build` to regenerate Forma.html and commit the result with your changes.
3. Run `npm test` and check the standalone file. For UI or audio changes, follow the [browser test instructions](README.md#browser-verification) and try keyboard and touch controls. Mention any tests you skipped.
4. Include only code and sounds you have permission to release under the MIT license. Leave personal projects, recordings and credentials out of commits and issue reports.

## Review

@0xpili reviews contributions to main. Changes pushed after approval require a fresh review. The repository administrator can bypass review for maintenance and their own changes. Please wait for review before merging.
