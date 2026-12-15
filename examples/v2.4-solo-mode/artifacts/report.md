# Leaving the tip empty now says "No tip" instead of showing an error

**If someone clears the tip field, everyone still gets their number, with "No tip" under the total. It's ready for you to look at on your phone. Nobody has seen it on a real screen yet.**

**Verdict:** AWAITING YOUR APPROVAL

> **Checked in solo mode: one assistant played every role, so the checks weren't independent.**

> **No screenshots.** There was no browser here, so nobody saw the change on a
> screen. The numbers and wording were tested. How it looks still needs your
> eyes (steps below).

## What it was

Your words: "light: when the tip field is left empty, show 'No tip' under the
total instead of '0%'." The app never showed "0%". Clearing the tip showed a red
error, "tip cannot be negative", with no amount at all. You approved treating an
empty tip as no tip, with "No tip" on the line under the total.

## What we did

- **Tip field empty:** the card shows "Each person pays 46.60", then "Total
  186.40", then "No tip" (for the opening bill of 186.40 and 4 people). The red
  error is gone for this case.
- **Typing a tip back** brings back today's card immediately.
- **A typed "0"** still shows "Tip 0.00 · Total …", as before.
- **With "Round up to whole numbers" on,** an empty tip works exactly like 0 %.
  "No tip" is not shown there, because rounding adds money to the tip (as you
  approved).
- **Real mistakes still show their error:** an empty bill, 0 people or a
  negative tip.
- The arithmetic file was not touched. Only the page changed, plus tests.

| | |
| --- | --- |
| **Who did what** | Tony planned · Christopher built · Mike checked · Adriana reviewed the page from its source code (no browser) · all four played in turn by one assistant (solo mode) |
| **What we touched** | the one screen (`index.html`), the page tests (`page.test.mjs`), and the team's notes (`known-gaps.md`, `user-view.md`) |
| **Risk** | low to medium. Low: when the tip has a value, the page works as before. Medium: it now shows an amount to pay where it used to show an error |
| **Appetite vs actual** | an hour · within it |
| **Proved** | 8 of 9 criteria passed on Mike's run, in automated tests (AC-1 to AC-7, AC-9). AC-8 (how it looks at phone size) is **not tested**. Gates: syntax check passed; 26 tests (25 passed, 0 failed, 1 marked "to do" that was already there), run three times with the same result. Mike planted four bugs on purpose and the tests caught all four (one only after he added a large-bill test) |
| **Work used** | light level · 5 agent runs (Tony 2, Christopher 1, Mike 1, Adriana 1) · 0 fix rounds · the estimate was about 5, size M |

## What to check on your phone (one at a time)

1. Open the app the way you usually do, or in this folder run
   `python3 -m http.server 8000`, then open `http://<this computer>:8000` on
   your phone.
2. Clear the **Tip %** field. You should see 46.60, then "Total 186.40", then
   "No tip" in normal black text, under the total.
3. Type 12 in the tip again. The card should go back to 52.19 / "Tip 22.37 ·
   Total 208.77".
4. Turn on **Round up to whole numbers** and clear the tip. You should see 47,
   "Tip 1.60 · Total 188.00", and "Rounding up adds 1.60 to the tip". Ask
   yourself: does "Tip 1.60" surprise you when the tip field is empty?
5. Turn round-up off, then slowly type **-5** into the tip. You may see "No tip"
   flash for a moment before the error appears.
6. Tell us "approved", or what to change.

## Still open

- **How it looks on a real screen**: steps 2 to 5 above (AC-8, not tested).
- **A phone may read half-typed input as empty.** On a real phone, a lone "-",
  or letters in some browsers, counts as an empty field, so it can show "No tip"
  instead of an error. Recorded in `docs/team/known-gaps.md`. Fixing it would
  be a small separate task.
- **Notes from Adriana, not defects.** On the No-tip card, the tip line comes
  after the total. On the normal card, the tip comes first. That's what you
  asked for ("under the total"). Also, with round-up on, the card says
  "Tip 1.60" while the tip field is empty.
- **Still open from before:** on the opening screen, the shares don't add up to
  the total by one cent. That still applies on the No-tip card. For example,
  100 split 3 ways shows 33.33 each and a total of 100.00.
- Not committed to git. A restore point was saved first: `before-empty-tip`.

## Where it is

On this computer, in development only. Nothing has been committed, pushed or
published.
