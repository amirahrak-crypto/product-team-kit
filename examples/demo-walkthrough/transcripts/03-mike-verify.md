VERDICT: FAIL

I found no defect that blocks this. The verdict is FAIL because the rules don't let me pass it: criterion 11, and the visual half of criterion 1, need a real browser, and there isn't one here, so they are not checked. Everything I could check holds. If Adriana's screenshots at 375 and 320 show the card and checkbox render correctly, I see no reason left not to call it done.

CRITERIA:
1. Real checkbox "Round up to whole numbers" between the inputs and the card, off on load — ✓ met in the markup, ? not checked on a screen. page.test.mjs confirms type="checkbox", no checked attribute, exact label text, after #tip and before #result.
2. Switch off = today's card character for character — ✓ met. A scratch harness ran the HEAD index.html and the working-tree index.html side by side, switch off, on 1,386 input combinations (empty, 0, negatives, "abc", 2.5 people, 1e3, 1e400, 10.005, tip 1e306…). 0 differences.
3. Toggling, and editing while on, re-render at once — ✓ met at the level of strings and events (page.test.mjs). Deleting the change listener in a scratch copy was caught by the test. Not proved: that a real browser fires these events.
4. Defaults with switch on → 53 / tip 25.60 / total 212.00 / "adds 3.23" — ✓ met, in the unit test and on the page.
5. Card adds up exactly to the cent — ✓ met for believable inputs: every bill from 0.01 to 200.00 × 1–10 people × 10 tip rates (2,000,000 cases) plus 20,000 seeded random bills up to 99,999.99, 1–30 people, 0–40% tip, checked in integer cents as the page prints them. Exception: overflow inputs (see FINDINGS).
6. Rounds up on the exact amount (90.01/3/0% → 31, 2.99, 93.00) — ✓ met. A planted bug (Math.ceil on the cent-rounded share) was caught: 4 tests failed.
7. Already-whole share not bumped (100/4/20% → 30, 120.00, nothing added) — ✓ met. extra is +0, no "-0.00".
8. 0 ≤ extra < people; 10/3/0% → 4, 2.00, 12.00 — ✓ met.
9. No floating-point noise; 99.99/1/0% → 100, extra 0.01 — ✓ met (every money figure matches /^\d+\.\d{2}$/, the share /^\d+$/).
10. Switch on with invalid inputs → today's error messages, never NaN — ✓ met for what a person types (empty, 0, negative). Overflow inputs are the exception.
11. Share still the biggest thing at 375; nothing wraps or overflows at 320 — ? not checked. No browser; a stub DOM cannot measure layout. This is the open item behind the FAIL.
12. Pure exported function in split.js with Mike's tests; check and test green — ✓ met (round-up.test.mjs).
MUST NOT CHANGE: ✓ held — switch-off screen identical (1,386-case comparison), split() untouched, split.test.mjs unedited and passing, defaults unchanged, no dependencies or build step.

GATES:
- 1 syntax (npm run check): passed, exit 0. Still parses split.js only.
- 2 unit tests (npm test): 18 tests, 17 passed, 0 failed, 1 todo (2 original, 9 in round-up.test.mjs, 6 in page.test.mjs, 1 todo).
- 3 end-to-end: no real gate exists. Added a substitute, page.test.mjs: runs index.html's own module script against a stand-in DOM. Proves the exact HTML of the card in each state and that events re-render. Does not prove layout, sizes, wrapping, colours, real browser events, or what a real number field passes the script.
- NOT RUN: a real-browser walk at 375 × 812 and 320 (no browser binary; may not install one). Gate 4 (visual) is Adriana's.

FINDINGS:
- [worth fixing] Inputs big enough to overflow make the switch-on card print NaN plus a false "nothing added" line.
  where: split.js (Math.round(base.grand * 100) becomes Infinity; Infinity - Infinity = NaN), shown by index.html.
  how to see it: switch on, Tip % = 1e306. Card: "Infinity / Tip NaN · Total Infinity / Already whole, so rounding up adds nothing". Switch off already shows "Infinity" for these inputs, so the class is pre-existing; NaN and the false line are new. No person at a dinner types this — not a blocker.
  test added: round-up.test.mjs, last test, marked { todo } — fails today without turning the gate red.
- [note] Bills with more than 2 decimals: bill + tip = total holds only against the cent-rounded bill (10.005/4/12% → 3, Tip 1.99, Total 12.00). Same as the switch-off card today. Recorded in known-gaps.md.
- [note] Real need: a small bill split many ways makes a big tip (12.00 ÷ 10 at 0% → 2 each, adds 8.00, a 67% tip). The line says it, so nothing is hidden; Tony may want more emphasis.
- [note] The switch-on wording is Christopher's choice and is unambiguous; the founder approves it from screenshots.

SECURITY LENS: Money is involved. No identity, permission or server — client-only, no storage, no network. Checked that nobody is told to pay less than their share and that the card adds up to the cent. innerHTML only interpolates numbers and fixed strings.

OUTSIDE THE TASK: none from Christopher. docs/team/user-view.md was written by Adriana. My writes: round-up.test.mjs, page.test.mjs, docs/team/known-gaps.md (3 new blind spots). Scratch files only under /tmp.
