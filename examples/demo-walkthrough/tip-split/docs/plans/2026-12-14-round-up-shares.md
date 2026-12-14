# Plan · Round each share up to a whole number, and show the extra tip

**Date:** 2026-12-14 · **Planned by:** Tony · **Mode:** PLAN

## The founder's request (verbatim)

> "Let me round each person's share up to a whole number so nobody has to deal
> with coins, and show how much extra tip that adds."

## Classification

- **CLASS:** feature — something new a user can do (choose to pay a whole number).
- **RUNS:** Christopher → Mike ‖ Adriana. **May is not called:** the change is
  one switch and one line inside the existing result card, with the layout,
  colours and hierarchy already fixed by `docs/team/conventions.md`. The founder
  approves the look from Adriana's screenshots before DONE.
- **NEEDS APPROVAL FIRST:** yes — it touches **money**: it changes the amount
  every person is told to pay and what the restaurant receives. The founder's
  request is clear; what they approve is the two calls below (switch off by
  default; the extra goes onto the tip).

## Read before planning

- `PRODUCT.md`, `docs/team/playbook.md` — read.
- `docs/team/decisions.md` — read; **empty**, nothing outranks this request.
- `docs/team/status.md` — one screen, two unit tests.
- `docs/team/known-gaps.md` — **no end-to-end test**: unit tests never prove
  what `index.html` shows. The criteria below are written so Mike can check the
  page by hand at 375 × 812.
- `docs/team/user-view.md` — **not written yet** (no first pass by Adriana).
- `docs/team/areas/` — **does not exist yet**; no area file applies.
- Code: `split.js`, `index.html`, `split.test.mjs`, `package.json`.

## SERIOUS — found while planning, not part of this task

**Today's default screen shows numbers that don't add up.** With the inputs
the page opens with (bill 186.40, 4 people, 12 %), it says "Each person pays
52.19" and "Total 208.77". But 4 × 52.19 = 208.76 — one cent short. Cause:
`split.js` rounds the share to the nearest cent, so whenever the total doesn't
divide evenly the shares don't sum to the total. This breaks the North Star
("It must never show a number that doesn't add up"). The new round-up mode does
not have this problem (whole shares always sum exactly), but with the switch off
the mismatch stays. **Suggested as a separate `bug` task**; not in this plan,
because the founder did not ask for it.

## Calls I made (assumptions — the founder can change any in a word)

1. **"Let me" = a switch the user turns on**, labelled "Round up to whole
   numbers", **off when the page opens**. Off, the screen is exactly today's.
2. **"Whole number" = whole currency units** (the app shows no currency).
3. **The extra goes onto the tip.** With the switch on, the tip and the total
   shown include the extra, so the card still adds up: share × people = total,
   bill + tip = total.
4. **The big number shows without decimals** ("53", not "53.00") — the point is
   no coins. Tip, total and extra keep two decimals.
5. **The switch is not remembered** after a reload. Not asked for.

## A better option to choose from (not swapped in)

- **A — as asked (recommended):** the switch. One more control on the screen;
  the big number is always the number people actually pay.
- **B — no switch:** always show a second line under the share, "or 53 each
  (+3.23 tip)". No control to find, but two numbers on the card, which the
  North Star's "one glance" argues against. Same price.

## Worked example (the page's default inputs, switch on)

| | today (off) | switch on |
| --- | --- | --- |
| each person pays | 52.19 | **53** |
| tip | 22.37 | 25.60 |
| total | 208.77 | 212.00 |
| extra from rounding | — | 3.23 |

Check: 4 × 53 = 212.00 · 186.40 + 25.60 = 212.00 · 22.37 + 3.23 = 25.60.

## Acceptance criteria

1. The page shows a switch (a real checkbox with a visible label, "Round up to
   whole numbers") between the inputs and the result card. It is **off** when
   the page loads.
2. With the switch **off**, the result card is character-for-character what it
   is today for any inputs (default inputs: "Each person pays / 52.19 / Tip
   22.37 · Total 208.77").
3. Turning the switch on updates the card immediately, with no reload, and so
   does changing any input while it is on. Turning it off restores criterion 2.
4. With the switch on and the default inputs (186.40, 4, 12 %), the card shows:
   each person pays **53**; tip **25.60**; total **212.00**; and a line stating
   that rounding up adds **3.23** to the tip.
5. **It always adds up** (switch on, any valid inputs): people × share = total
   shown, exactly to the cent; bill + tip shown = total shown; original tip +
   extra = tip shown.
6. **It always rounds up, never down**, decided on the exact amount, not the
   cent-rounded one: bill 90.01, 3 people, 0 % → **31** each, extra **2.99**,
   total **93.00** (rounding the cent-rounded share 30.00 would give 30 and
   collect 90.00 — one cent short; that is a fail).
7. **A share that is already whole is not bumped:** bill 100, 4 people, 20 % →
   **30** each, total 120.00, and the line says nothing was added (no "-0.00",
   no negative, no 1-unit bump from floating-point error).
8. The extra is never negative and is always less than one unit per person
   (0 ≤ extra < people). Example: bill 10, 3 people, 0 % → **4** each, extra
   **2.00**, total 12.00.
9. No floating-point noise reaches the screen: every money figure is shown with
   exactly two decimals (the share with none), e.g. bill 99.99, 1 person, 0 % →
   **100** each, extra **0.01** (not 0.010000000000005).
10. With the switch on, invalid inputs show exactly the same error messages as
    today (e.g. people 0 → "people must be a whole number, at least 1"), never
    NaN or a blank card.
11. At 375 × 812 the share is still the biggest thing on the screen, and nothing
    wraps badly or overflows at 320 wide, with the switch on and off.
12. New arithmetic lives in `split.js` as a pure, exported function covered by
    unit tests (Mike's) for criteria 4–9; `npm run check` and `npm test` are green
    on Mike's run.

## Must not change

- The screen with the switch off — wording, numbers, layout, colours.
- `split(total, people, tipPct)`: its arguments, its errors, and its return
  value `{ tip, grand, perPerson }` — exactly those three keys, because the
  existing test compares it with `deepEqual`.
- The two existing tests, unedited, still passing.
- The default input values (186.40, 4, 12).
- No new dependencies, no build step.

## For Christopher

- **Read:** `docs/team/conventions.md` (pure logic in `split.js`, page only
  renders; colours; phone layout), `docs/team/known-gaps.md`.
- **Build:** a new exported pure function in `split.js` (e.g.
  `roundUpShares(total, people, tipPct)`) that reuses `split()` and returns the
  whole share, the new tip, the new total and the extra. **Work in integer
  cents** to decide the ceiling (`ceil(grandCents / (people * 100))`) — never
  `Math.ceil` on the already-rounded `perPerson`, and never on a float that may
  read 30.000000000000004. Round the extra to cents.
- In `index.html`: one checkbox + label between the tip input and the result
  card, wired to the same `render()`; with it on, render the whole share, the
  updated tip and total, and the extra line. Reuse existing styles; nothing new
  beyond what the switch needs.
- **Edges:** do not change `split()` or its return shape; do not fix the
  existing 1-cent mismatch (separate task); do not touch `split.test.mjs` (tests
  are Mike's). Give Mike and Adriana your list of changed files.

## Price

- Christopher ~30–40 min · Mike ~30 min (unit tests + checking the page by hand,
  since there is no end-to-end gate) · Adriana ~20 min (screenshots).
  **About 1.5 hours of team time.**
- **To make it cheaper:** drop the switch and always round up (option "always
  on") — saves ~15 min, but changes what every user sees by default.

## Gates that apply

1. syntax — `npm run check` (note: only checks `split.js`, not the page script)
2. unit tests — `npm test`
3. end-to-end — **missing**: Mike opens `index.html` at 375 × 812 and checks
   criteria 2–10 on the page itself
4. visual — Adriana's screenshots at 375 × 812 (and 320): switch off (default),
   switch on (default inputs), switch on with an already-whole share, switch on
   with an error

## Risk

Low technically, but it is money: the main risks are a share that rounds the
wrong way at a cent boundary (criteria 6–7) and float noise on screen
(criterion 9). Both are named in the criteria so Mike tests them directly.
