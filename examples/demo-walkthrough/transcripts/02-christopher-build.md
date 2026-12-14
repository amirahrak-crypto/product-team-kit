CHANGED:
- split.js: added an exported pure function, `roundUpShares(total, people, tipPct)`. It returns `{ tip, grand, perPerson, extra }`, where perPerson is a whole number. It calls `split()` first, so bad inputs get exactly the same errors. The ceiling is decided in integer cents on the exact grand total, using an integer comparison rather than Math.ceil on a float. `split()` itself is untouched.
- index.html: added one checkbox, "Round up to whole numbers" (`id="round"`, `autocomplete="off"`), between the Tip % input and the result card, wired with `change` to the same `render()`. When on, `render()` hands off to `renderRounded()` inside the same try/catch: whole share with no decimals, new tip and total with 2 decimals, one extra line. Added two small CSS rules, `.check` and `.check input` (without them the global `input { width:100% }` stretches the checkbox). Row is 44px tall and fully tappable. No new colours. The switch-off template is byte-for-byte the old one.

WHAT SHOULD NOW HAPPEN:
- On load the checkbox is off, and the card should read exactly "Each person pays / 52.19 / Tip 22.37 · Total 208.77".
- With it on and the default inputs: "53 / Tip 25.60 · Total 212.00 / Rounding up adds 3.23 to the tip".
- Toggling or typing re-renders at once.
- Plan examples, in my development runs only (not evidence): 90.01/3/0 → 31, extra 2.99, total 93.00 · 100/4/20 → 30, total 120.00, "Already whole, so rounding up adds nothing" · 10/3/0 → 4, extra 2.00, total 12.00 · 99.99/1/0 → 100, extra 0.01.
- Invalid inputs with the switch on show the same three error messages as with it off.
- Fuzzed roundUpShares with 200,000 random inputs; every invariant held. npm run check and npm test (2 passing) green on my run — Mike's run is the one that counts.

WHAT I DID NOT DO:
- Did not look at the page in a real browser; no screenshots (no browser binary in this environment). Ran the page script against a stub DOM to check card text. Layout, 320px wrapping and criterion 11 are not checked at all — Adriana needs to.
- Wrote no unit tests (Mike's, for criteria 4–9). Did not fix the 1-cent mismatch, as the plan said.

NEEDS THE FOUNDER:
nothing

NOTICED, DID NOT TOUCH:
- parseInt turns "2.5" people into 2 without saying so (existing behaviour).
- An empty Tip % field shows "tip cannot be negative", which is misleading (existing behaviour).
- The existing 1-cent mismatch (52.19 × 4 = 208.76, not 208.77), as Tony noted.

UNSURE ABOUT:
- Return shape `{ tip, grand, perPerson, extra }` mirrors split(); Tony should say if he wants `share`.
- Wording of the nothing-added line, "Already whole, so rounding up adds nothing", is my choice.
- A tiny bill split many ways: 0.01 between 10 people gives 1 each and a 9.99 "tip". Correct per plan, maybe surprising.
- Bills with more than 2 decimals: "bill + tip = total" holds only against the cent-rounded bill (same as split() today).
- The checkbox's look (native style, default accent colour, 600-weight label) has not been seen on a screen by anyone yet.
