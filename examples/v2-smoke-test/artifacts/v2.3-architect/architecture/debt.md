# Structural debt

> What we know is not shaped well, what it costs to keep, and when to pay it.
> Carmela adds; Tony proposes paying an item when its trigger arrives.

| added | what | what it costs us now | pay it when |
| --- | --- | --- | --- |
| 2026-12-14 | The stand-in page loader is copied in `page.test.mjs` and `empty-tip.test.mjs`, and rewrites only `'./split.js'` | every new module the page imports breaks both files, and each fix has to be made twice | now, minimally (widen the rewrite to every `./*.js`); the shared loader file the next time a page test is added |
| 2026-12-14 | The page's logic (reading inputs, render, and soon Save and sign-in) is an inline script in `index.html` | gate 1 never syntax-checks it, and it can only be tested through the stand-in DOM; Part B will roughly double it | when Part B starts, or the inline script passes about 150 lines: move it to `page.js`, leaving `index.html` as markup |
| 2026-12-14 | No tool checks the rules in `rules.md` | a crossed boundary is found only by reading | with this task: a small `structure.test.mjs` (no dependency) that fails when `split.js` imports anything, or anything but `usual.js` mentions `localStorage` |
| 2026-12-14 | Gate 1 (`npm run check`) syntax-checks only `split.js`; `usual.js` (and later `account.js`) are never checked by it | a syntax slip in a new module is found only when a test or the page happens to load it | when the review fixes for remember-split-settings land: widen the check to every top-level `*.js` (Tony/Mike own `gates.md`) |
