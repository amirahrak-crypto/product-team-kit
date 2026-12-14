# A real user's first ten minutes

> Adriana's study. Before every visual pass she reads this. She writes what a
> real user would meet — what reads well, what confuses, what misleads — and
> keeps the coverage list at the end current.

## What a user meets

> First pass: 2026-12-14, during the round-up task. **Written from source only**
> (`index.html`, `split.js`): no browser was available, so nothing here has been
> seen on a screen yet. The next pass with a browser should confirm or correct it.

**The screen.** One page, left to right, English. "Tip Split" heading (22 px),
then three stacked fields — Bill total, People, Tip % — each with a bold label
above a full-width 18 px input, then (since 2026-12-14) a checkbox row "Round up
to whole numbers", then a white card: "Each person pays" / the share in 28 px
bold / "Tip … · Total …". The page opens already filled (186.40, 4, 12 %), so the
user sees an answer before touching anything. Good: the share is the biggest
thing on the screen; inputs are 18 px, so iOS will not zoom on focus.

**At 375 wide** the content is 327 px (24 px body padding), the card's inside is
295 px. **At 320** the content is 272 px and the card's inside 240 px — every
16 px line longer than about 30 characters is at risk of wrapping there.

**What reads well.** One glance gives the number. The card updates as you type,
no button. The checkbox row is a full 44 px tap target, the whole label tappable.

**What confuses or misleads (as of 2026-12-14).**
- The default screen does not add up: 4 × 52.19 = 208.76, the card says 208.77
  (found by Tony; a separate bug task).
- Clearing the Tip field shows "tip cannot be negative" — the user typed nothing
  negative. Clearing Bill total shows "total must be more than zero", which is
  fine.
- Typing 2.5 in People quietly splits between 2 (`parseInt`), with no error;
  the field still says 2.5.
- Errors start lower-case with no full stop, in red #b00020 inside the white
  card; written for a person, but terse.
- Numbers have no thousands separator and no currency sign.
- With round-up on, "Tip 25.60" already includes the extra, and the next line
  says "Rounding up adds 3.23 to the tip". A tired reader can take that as 3.23
  on top of 25.60.

**Look and feel.** Warm off-white (#faf7f2), near-black text, one white card. The
only saturated colours are the error red and, since 2026-12-14, the browser's
default checkbox accent (system blue on iOS and Chrome), which no convention
chose.

## Standing coverage list

<!-- For each area of the product: the screens and states any change there must
     be checked against. -->

### The one screen — inputs and result card
Any change to `index.html` or to what `split.js` returns is checked at
**375 × 812 and 320 × 812** against:

1. Default inputs, round-up **off** (the opening screen).
2. Default inputs, round-up **on** (extra line showing an amount).
3. Round-up on with an **already-whole share** (100, 4, 20 %) — the "nothing
   added" line, which is the longest line on the card.
4. Round-up on (and off) with an **error**: People 0; Tip field cleared; Bill
   field cleared.
5. **Long numbers**: a 7-digit bill (1234567.89, 3, 15 %) — the Tip/Total line
   and the big share must not overflow at 320.
6. **10 people** (the top of the user's range) with a small bill, round-up on —
   the extra can approach 10 units.
7. **Checkbox** off and on, and its focus ring (keyboard / switch control).
8. **On-screen keyboard open** on a phone: is the card still visible while
   typing in Tip %?

No dark mode, no loading state, no empty list exist in this product today.
