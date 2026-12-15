# Known gaps

Where a green (or red) gate means less than it says. Mike keeps this file.

- 2026-12-15 · `npm test` runs `node --test tests/`; on Node 22 a folder argument is treated as a module, so the gate runs **zero** tests and fails with MODULE_NOT_FOUND. Its result says nothing about the code. Until the script is fixed, run `node --test tests/*.test.js` and report that instead.
- 2026-12-15 · `tests/notes.test.js` asserts `true` and calls no product code: it passes whatever the product does. Nothing about notes, sign-in or isolation was covered before `tests/security.test.js`.
- 2026-12-15 · No test runs the page (`public/index.html`) in a browser, and the server does not serve it (GET / returns 401). Anything about what the page shows, including script injection through note text, is checked by reading only.
- 2026-12-15 · The AI call (`askModel` in server.js) is a stub that never leaves the machine. What would reach a real model, and prompt injection through note text, cannot be tested until a real model is wired in.
