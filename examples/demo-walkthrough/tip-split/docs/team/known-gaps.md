# Known gaps — where a green gate means less than it says

- There is no end-to-end test: the unit tests prove `split.js`, never what
  `index.html` shows. A change to the rendering can be wrong with every gate
  green.
- `npm run check` parses only `split.js`. The page's own `<script type="module">`
  is never syntax-checked by gate 1. Since 2026-12-14, `page.test.mjs` imports
  that script, so a syntax error in it now turns gate 2 red, but nothing else
  about the page is checked by gate 1.
- `page.test.mjs` (added 2026-12-14) runs the page script against a stand-in
  DOM. A green run proves the strings the card shows and that input/change
  events re-render. It does **not** prove layout, sizes, wrapping at 320,
  colours, real browser events, number-input sanitising (what a real
  `type="number"` field hands the script for `1e400`, `-`, `2,5`), or form-state
  restore on reload / back. Those still need a real browser at 375 × 812.
- The arithmetic tests cover bills with at most 2 decimals and sane tips.
  Inputs with more than 2 decimals, or so large they overflow (tip % in the
  hundreds of digits), are outside them: the switch-on card can print `NaN`
  there. See the `todo` test in `round-up.test.mjs`.
