# When the tip is left empty, say "No tip" under the total · 2026-12-15

> Written by Tony before any code exists. Mike and Adriana check against THIS
> file, not against anything the builder says later. Christopher may not edit it.
> Solo mode: one assistant plays every role in turn; this file was written and
> saved before any product file was touched.

**Class:** bug
**Lane:** full (it changes what amount people are told to pay when the tip is empty: money, so full whatever its size)
**Runs:** christopher, mike, adriana
**Needs the owner's approval first:** yes: it touches money (an empty tip now produces an amount to pay where today it produces an error), and two calls below need the owner's yes
**Checkpoint first:** yes
**Level and cost:** light (named in the request) · about 5 agent runs (Tony PLAN, Christopher, Mike, Adriana, Tony CLOSE), 8 if the one light fix round is used · size M (borderline S) · driven by the money floor: Mike and Adriana check at standard depth (375 and 320, every state of the card), whatever the level

## The owner's request (verbatim)

> "light: when the tip field is left empty, show 'No tip' under the total instead of '0%'."

## The problem

At the end of a dinner where nobody tips (or someone clears the field to "start
again"), the user empties the Tip % field. **Today the page never shows "0%"**:
with the tip empty, the card turns into a red error, "tip cannot be negative",
with no amount at all (`index.html` passes `parseFloat('')` = NaN to `split()`,
which refuses it; `page.test.mjs` asserts exactly this, criterion-10 case
`['tip', '', …]`; Adriana's `user-view.md` already lists it as misleading: "the
user typed nothing negative"). So the real need is: **an empty tip means no
tip, and the card should give everyone their number and say plainly that there
is no tip**, instead of an error that accuses them of a negative tip.

The request's "instead of '0%'" does not match the code. I plan for the need
(the owner's "No tip" wording, under the total) and ask the owner to confirm
the layout (question 1).

## Appetite

An hour of building. Light level.
**Cut first if it runs long:** nothing to cut; it is one state of one card.
**No-gos:** no change to `split.js`; no change to any card when the tip has a
value (including a typed "0"); no change to error wording; no new control; no
remembering inputs; no fixing the cent mismatch on the default screen (separate
serious bug from 2026-12-14, still open).
**Rabbit holes:**
- *What does "empty" mean in a real browser?* A `type="number"` field hands the
  page an empty value both when it is cleared and when what is typed is not a
  number yet (e.g. a lone "-"). Decision: "empty" = the field's value is the
  empty string. Telling "cleared" from "not a number yet" (`validity.badInput`)
  is out of scope at light; Mike records it in `known-gaps.md`, and the owner's
  phone check covers it.
- *Round-up on + empty tip.* Rounding puts money onto the tip, so "No tip"
  would be untrue there. Decision (question 2): with the switch on, an empty tip
  behaves exactly like 0 %, and "No tip" is not shown.

## Risks
- **value:** low (fixes a misleading error on a common action).
- **usability:** low.
- **feasibility:** low (page-only change).
- **viability:** the real one is small but real: this makes the page show an
  amount to pay in a state where it showed none. Every number shown must be the
  0 % numbers, to the cent. The North Star: "It must never show a number that
  doesn't add up."

## Acceptance criteria

Default inputs are bill 186.40, 4 people. "Empty" = the Tip % field holds nothing.

- **AC-1** (the main path) Given bill 186.40, 4 people, round-up off, when the
  user clears the Tip % field, then the card shows, in this order: "Each person
  pays", **46.60** (the big number), "Total 186.40", and on the line under it
  "**No tip**". No red error, no "0%", no "Tip 0.00" line.
- **AC-2** (it adds up) Given any valid bill and people with the tip empty and
  round-up off, then the share and total shown are exactly, character for
  character, the share and total the card shows today for the same inputs with
  the tip typed as "0".
- **AC-3** (live) Given the No-tip card, when the user types 12 in Tip %, then
  today's card returns at once with no reload ("52.19", "Tip 22.37 · Total
  208.77", no "No tip"); clearing the field again brings back AC-1's card.
- **AC-4** (typed zero is not empty) Given the tip typed as "0", then the card
  is exactly today's: "Each person pays / 46.60 / Tip 0.00 · Total 186.40", no
  "No tip".
- **AC-5** (error path) Given the tip empty, when the bill is empty, 0 or
  negative, then the card shows "total must be more than zero"; when people is
  empty or 0, "people must be a whole number, at least 1". A negative tip ("-1")
  still shows "tip cannot be negative". Never NaN, never a blank card. Same with
  round-up on.
- **AC-6** (round-up on) Given round-up on and the tip empty, then the card is
  exactly the round-up card for tip "0": for 186.40 / 4 that is "47", "Tip 1.60
  · Total 188.00", "Rounding up adds 1.60 to the tip"; for 100 / 4 it is "25",
  "Tip 0.00 · Total 100.00", "Already whole, so rounding up adds nothing". No
  "No tip" line with the switch on.
- **AC-7** (first use) Given the page is opened fresh, then it opens with tip
  12 and today's card, unchanged.
- **AC-8** (what it looks like) At 375 × 812 and 320 × 812, the No-tip card:
  "No tip" is in the card's normal text (not red, not bold, not the big size),
  on its own line under "Total …"; the share is still the biggest thing on the
  screen; nothing wraps or overflows. Needs a real browser; if none exists, it
  is NOT TESTED and goes to the owner as steps to check on their phone.
- **AC-9** (gates) `npm run check` and `npm test` are green on Mike's run, with
  `split.js` unchanged.

## Must not change
- `split.js`: not one byte. `split()` and `roundUpShares()` keep refusing a NaN
  tip (the page decides what "empty" means, not the arithmetic).
- Every card where the tip field has a value, round-up off or on.
- Every error message's wording, and which error wins when several inputs are bad.
- The checkbox, the layout, the colours.

## Tests whose expectation this task changes
- `page.test.mjs`, test "criterion 10: switch on with bad or empty inputs shows
  today's error messages", case `['tip', '', 'tip cannot be negative']`: old →
  an empty tip shows the error, on and off alike; new → off shows AC-1's card,
  on shows AC-6's card (so this case leaves the "on equals off" loop). Every
  other case in that test stays exactly as it is.

## Assumptions
- "Instead of '0%'": the page shows no "0%" anywhere today; the state the owner
  means is the empty-tip state, which shows an error. (Question 1 confirms.)
- A typed "0" is a choice the user made; it keeps today's "Tip 0.00" card.
- Only an empty field counts as empty; whitespace cannot be typed into a number
  field.
- With round-up on, "No tip" is not shown (question 2).

## Questions for the owner (with recommended answers)
1. Today an empty tip shows a red error ("tip cannot be negative"), not "0%".
   **Recommended:** an empty tip counts as no tip; the card shows the share,
   "Total 186.40", and "No tip" on the line under it (the "Tip 0.00" part goes).
2. With "Round up to whole numbers" on, rounding adds money to the tip, so "No
   tip" would be untrue. **Recommended:** with the switch on, an empty tip works
   exactly like 0 % and "No tip" is not shown.

## For Christopher
Change only `index.html`'s script: read the tip field; if its value is the empty
string, call `split()` / `roundUpShares()` with 0 and, with round-up off, render
the No-tip card of AC-1. Leave `split.js` alone. Update only the one test case
listed above; add a test of your own for AC-1. Errors must keep coming from
`split()` so their wording and order stay the same.

**Areas touched:** the one screen (`index.html`); no area files exist.
**Gates that apply:** 1 syntax (`npm run check`), 2 unit + page tests
(`npm test`), 3/4 browser and screenshots (no browser here: the owner checks).

## Option the owner did not ask for
- **Same treatment for a typed "0"** (show "No tip" instead of "Tip 0.00"). One
  more line of code; it would change a card the owner did not mention, so not
  swapped in.
