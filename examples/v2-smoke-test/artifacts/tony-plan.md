# An empty tip box means no tip, not an error · 2026-12-14

> Written by Tony before any code exists. Mike and Adriana check against THIS
> file, not against anything the builder says later. Christopher may not edit it.

The owner's request, verbatim: "If someone leaves the tip box empty, the app
shows an error. It should just treat it as no tip."

**Class:** bug
**Lane:** quick
**Runs:** christopher, mike, adriana
**Needs the owner's approval first:** no. Nothing here moves or stores money,
touches identity or permissions, or changes what a user typed; it changes how a
blank field is read. The result is visible, so the owner approves the
screenshots before it is called done.
**Checkpoint first:** no

## The problem
At the end of a meal, the person holding the phone often wants no tip (service
already on the bill, or tipping in cash). They clear the Tip % box and the card,
instead of a number, shows red text: "tip cannot be negative". They typed
nothing negative, so the app looks broken, nobody gets their number, and the
only way out is to guess that they must type 0. That breaks the North Star's
"everyone their number in one glance, with no surprises".

Cause, from the source: the page reads the empty Tip box as "not a number"
(`parseFloat('')` is `NaN`), and `split()` refuses that with the negative-tip
message. Adriana already recorded this in `docs/team/user-view.md`.

## Appetite
About an hour of building, plus checking. It is a one-field fix.
**Cut first if it runs long:** nothing optional is in scope; if it runs long,
stop and say why.
**No-gos:**
- No change to how an empty **Bill total** or **People** box behaves; they keep
  their errors. The owner asked about the tip only.
- No rewording of any error message (Adriana's "terse, lower-case" note is a
  separate task).
- No fix for the default screen not adding up (4 × 52.19 = 208.76, card says
  208.77). That is its own bug task.
- No fix for People 2.5 quietly becoming 2. Separate.
- No placeholder, hint text or new element on the screen (see the option at
  the end).
- No change to `split.js`.
**Rabbit holes:**
- *Parsing every way a person can type a number (decimal commas, spaces).*
  Decision: do not write our own number reading and do not change the field
  type. Only a box that is truly empty counts as no tip; when the browser flags
  the text as unreadable, keep today's error.
- *Making `split()` treat "not a number" as zero.* Decision: no. That would
  also turn any other broken input into a silent zero tip. Fix it where the
  page reads the Tip box.

## Risks
- **value:** low. The owner asked for it, and a cleared box is a common move.
- **usability:** the one real risk. If "empty" is read too loosely, a typo the
  browser cannot read (for example "2,5" on a phone that does not accept
  commas) would silently become no tip, which is a surprise money figure.
  AC-7 guards it.
- **feasibility:** low.
- **viability:** low. Nothing is stored, sent or charged.

## Acceptance criteria
- **AC-1** Given the page as it opens (186.40, 4 people, 12 %, round-up off),
  when the user deletes everything in the Tip % box, then the card shows
  "Each person pays" / **46.60** / "Tip 0.00 · Total 186.40", with no red text.
- **AC-2** Given the same inputs with "Round up to whole numbers" ticked, when
  the user empties the Tip % box, then the card shows "Each person pays" /
  **47** / "Tip 1.60 · Total 188.00" / "Rounding up adds 1.60 to the tip"
  (47 × 4 = 188.00 and 186.40 + 1.60 = 188.00).
- **AC-3** Given any bill and number of people, when the Tip % box is empty,
  then the card is exactly the same, character for character, as the card for
  the same inputs with Tip % "0", with round-up off and with it on. Check at
  least: 186.40 / 4; 100 / 4 (off: 25.00, Tip 0.00 · Total 100.00; on: 25,
  "Already whole, so rounding up adds nothing"); 90.01 / 3 with round-up on
  (31, Tip 2.99 · Total 93.00).
- **AC-4** Given the Tip % box is empty and the card shows the no-tip figures,
  when the user types 15, then the card changes at once, with no button, to
  53.59 / "Tip 27.96 · Total 214.36" (round-up off).
- **AC-5** (first use) Given the page opens with the Tip % box already empty
  (for example the browser restores an emptied form after reload or Back), when
  it first draws the card, then the card shows the no-tip figures for the bill
  and people shown, not an error.
- **AC-6** (error path) Given Tip % is "-1", then the card still shows
  "tip cannot be negative", with round-up off and on.
- **AC-7** (error path) Given the Tip % box holds text the browser cannot read
  as a number (in Chrome, typing just "e" or just "-": the browser flags it as
  bad input and hands the page an empty value), then the card shows an error,
  today's "tip cannot be negative", and **not** no-tip figures.
  *How it is checked, since the stand-in page cannot type into a real number
  box (known-gaps.md):* Mike gives the stand-in Tip field an empty value and a
  bad-input flag and checks the card shows the error; Adriana confirms it in a
  real browser at 375 × 812 if one is available. If no real browser is
  available, Mike's stand-in check is the evidence and the report lists real
  browsers (Safari on iPhone above all) as still open.
- **AC-8** (other empty boxes unchanged) Given Bill total is emptied, then the
  card shows "total must be more than zero"; given People is emptied, then it
  shows "people must be a whole number, at least 1"; with round-up off and on,
  exactly as today.
- **AC-9** Given the user empties the Tip % box, when the card redraws, then the
  Tip % box itself is still empty: the app does not write "0" or anything else
  into it.

## Must not change
- The opening card: 52.19 / "Tip 22.37 · Total 208.77", round-up off; and with
  it on: 53 / "Tip 25.60 · Total 212.00" / "Rounding up adds 3.23 to the tip".
- Every card for a Tip % box that holds a number: same figures, same text.
- `split.js` (both `split()` and `roundUpShares()`), including that both still
  refuse a tip that is not a number when called directly
  (`split(100, 2, NaN)` still throws "tip cannot be negative").
- The wording of all three error messages.
- The screen: fields, their order and starting values, the checkbox, the card's
  layout, sizes and colours. No new elements.

## Assumptions
- "Empty" means the box has nothing in it. Text the browser cannot read is not
  treated as empty, because a silent zero tip from a typo is worse than an
  error the person can see.
- Only the tip box changes. An empty bill has no sensible meaning, and an empty
  People box is not "nobody"; the owner asked about the tip.
- No approval before work: this reads a blank field differently and touches no
  money movement, identity, permissions or user data. The visible result still
  needs the owner's approval from screenshots.
- No hint text in the empty box; it would be a visible copy change nobody asked
  for. Offered below as an option.
- Whether Safari on iPhone flags unreadable number text the way Chrome does is
  not known here. The fix relies on the browser's flag where it exists; Safari
  is reported as open if no one can try it.

## For Christopher
Change only the page script in `index.html`, where it reads the Tip % box for
both `split()` and `roundUpShares()`: a truly empty box (value `''` and the
browser not flagging bad input, `validity.badInput`) is passed as `0`; anything
else is passed as today (`parseFloat`). Both render paths must read the tip the
same way, so put the reading in one place. Do not write into the field. Do not
touch `split.js`, the error texts or the CSS.

## Tests whose expectation this task changes
- `page.test.mjs`, criterion 10, case `['tip', '', 'tip cannot be negative']`:
  old → an empty tip shows "tip cannot be negative"; new → an empty tip shows the
  same card as tip "0" (AC-1, AC-3). Christopher changes exactly this expectation
  and nothing else in any test file.

**Areas touched:** none yet (no area files exist; the one screen and its result
card).
**Gates that apply:** 1 syntax (`npm run check`), 2 unit tests (`npm test`,
which includes `page.test.mjs`), 4 screenshots at 375 × 812 and 320 × 812 for
the changed states (Tip emptied, round-up off and on; AC-7's error if a real
browser is available). Gate 3 is still missing; the stand-in page test covers
the strings, not layout.

## Option the owner did not ask for
Show a faint "0" inside the Tip % box when it is empty, so an empty box visibly
reads as "no tip" before the person even looks at the card. About 15 minutes of
building, one more screenshot to approve. It adds to this fix; it replaces
nothing. Not built unless the owner says yes.
