CLASS: feature
RUNS: christopher, mike, adriana (May not called: the change is one switch and one line inside the result card, whose layout, colours and hierarchy docs/team/conventions.md already sets. The founder approves the look from Adriana's screenshots.)
NEEDS APPROVAL FIRST: yes. It touches money: it changes how much every person is told to pay and how much the restaurant gets. The founder approves two calls: the switch starts off, and the extra goes onto the tip.
PLAN FILE: docs/plans/2026-12-14-round-up-shares.md

FOR THE FOUNDER (their language, 3–5 lines):
SERIOUS, found while planning: today's opening screen doesn't add up. It shows 52.19 each and a total of 208.77, but 4 × 52.19 = 208.76, one cent short. I suggest fixing this as a separate bug task. This plan doesn't touch it.
What you asked for: a "Round up to whole numbers" switch, off when the page opens. When it's on, everyone pays a whole number (53 instead of 52.19), the tip and the total grow to match, and a line shows the extra (3.23 here). The card still adds up exactly.
Cost: about 1.5 hours of team time. Risk is low, but it's money, so the checks focus on rounding the right way at the edges.
What could be cut: drop the switch and always round up. That saves about 15 minutes, but it changes what every user sees.
Other option, same price: no switch, and always show a second line, "or 53 each (+3.23 tip)". You'd have nothing to find, but two numbers on the card. I recommend the switch.

ACCEPTANCE CRITERIA:
1. A real checkbox labelled "Round up to whole numbers" sits between the inputs and the result card. It is off when the page loads.
2. With the switch off, the result card is character-for-character today's card for any inputs. Default inputs: "Each person pays / 52.19 / Tip 22.37 · Total 208.77".
3. Turning the switch on or off updates the card at once, with no reload. Editing any input while it's on also updates it at once.
4. Switch on, default inputs (186.40, 4, 12%): 53 each, tip 25.60, total 212.00, and a line saying rounding up adds 3.23 to the tip.
5. Switch on, any valid inputs: people × share = total shown, exactly to the cent. Bill + tip shown = total shown. Original tip + extra = tip shown.
6. Rounding is always up, decided on the exact amount and not the cent-rounded one. Bill 90.01, 3 people, 0% → 31 each, extra 2.99, total 93.00. Getting 30 each is a fail.
7. A share that is already whole is not bumped. Bill 100, 4 people, 20% → 30 each, total 120.00, and the line says nothing was added (no "-0.00", no negative).
8. The extra is never negative and is always less than one whole unit per person (0 ≤ extra < people). Bill 10, 3 people, 0% → 4 each, extra 2.00, total 12.00.
9. No floating-point noise reaches the screen. Money figures show exactly 2 decimals, and the share shows none. Bill 99.99, 1 person, 0% → 100 each, extra 0.01.
10. Switch on with invalid inputs: exactly today's error messages, never NaN or a blank card.
11. At 375 × 812 the share is still the biggest thing on the screen. Nothing wraps badly or overflows at 320 wide, switch on or off.
12. The new arithmetic is a pure exported function in split.js, covered by Mike's unit tests for criteria 4–9. npm run check and npm test are green on Mike's run.

MUST NOT CHANGE:
- The screen with the switch off: wording, numbers, layout, colours.
- split(total, people, tipPct): its arguments, its errors, and its return shape, exactly { tip, grand, perPerson }. The existing test uses deepEqual on it.
- The two existing tests stay unedited and passing.
- The default inputs (186.40, 4, 12).
- No dependencies and no build step get added.

FOR CHRISTOPHER:
- Read docs/team/conventions.md and docs/team/known-gaps.md first.
- Add a new exported pure function to split.js, for example roundUpShares(total, people, tipPct). It reuses split() and returns the whole share, the new tip, the new total and the extra.
- Decide the ceiling in integer cents: ceil(grandCents / (people*100)). Never call Math.ceil on the cent-rounded perPerson or on a raw float. Round the extra to cents.
- In index.html, add one checkbox and its label between the tip input and the result card, wired to the same render(). When it's on, render the whole share without decimals, the new tip and total, and the extra line. Reuse the existing styles.
- Edges: do not change split() or its return shape · do not fix the existing 1-cent mismatch (separate task) · do not touch split.test.mjs · hand Mike and Adriana your list of changed files.
- Assumptions I made: the switch isn't remembered after a reload; "whole number" means whole currency units; the big number shows "53", not "53.00".

AREAS TOUCHED: none yet (docs/team/areas/ does not exist yet; user-view.md has no first pass; decisions.md is empty).
GATES THAT APPLY:
- 1 syntax (npm run check) — checks only split.js, not the page script.
- 2 unit tests (npm test).
- 3 end-to-end: missing. Mike checks criteria 2–10 by hand on index.html at 375 × 812.
- 4 visual: Adriana's screenshots at 375 × 812 and 320, four states: switch off; on with default inputs; on with an already-whole share; on with an error.
