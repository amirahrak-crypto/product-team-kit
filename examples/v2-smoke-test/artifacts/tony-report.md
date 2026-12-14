# Clearing the tip box now means "no tip", but nobody has seen it on a screen yet

**The fix is built and passed every check we could run here, but it is not done
until someone looks at it on a real phone, because no browser was available to
take screenshots.**

**Verdict:** NOT DONE (nothing is broken; it is unseen)

> **Before you rely on it.** Every check so far ran on a stand-in copy of the
> page (a test version that runs the page's own logic without a real browser).
> Two things only a real phone can show: what the page looks like after the
> change, and what Safari on iPhone hands the app when someone types text it
> cannot read as a number. If Safari behaved badly there, a typo could quietly
> become "no tip" instead of an error. The five-minute check under
> *Still open* settles both.

## What it was
You said: "If someone leaves the tip box empty, the app shows an error. It
should just treat it as no tip." Clearing the Tip % box made the card show red
text, "tip cannot be negative", although nobody typed anything negative. People
who wanted no tip got no number at all.

## What we did
When the Tip % box is completely empty, the app now works it out as a 0 % tip
and shows everyone's number. Nothing is written into the box, so it stays empty
on screen. If the box holds something the phone cannot read as a number, the app
still shows the error, so a typo never turns silently into "no tip". The Bill
total and People boxes behave exactly as before when emptied. Nothing else on
the screen changed: same fields, same layout, same wording.

| | |
| --- | --- |
| **Who did what** | Tony planned · Christopher built · Mike checked and tried to break it · Adriana could not run (no browser here) |
| **What we touched** | how the page reads the Tip % box; one existing test that expected the old error was updated, as the plan allowed |
| **Risk** | low. Nothing is stored, sent or charged. The one real risk is a phone treating unreadable text as empty (see the box above) |
| **Appetite vs actual** | about an hour · a small change in one place, no overrun reported |
| **Proved** | 9 of 9 criteria passed on the stand-in page. Syntax check passed. 29 automatic tests: 28 passed, 0 failed, 1 already-known placeholder. Mike planted 5 deliberately wrong versions of the fix and the tests caught all 5. Screenshots: not taken (no browser) |

What Mike confirmed, in numbers you can check yourself:
- Tip emptied, round-up off: **46.60** each, "Tip 0.00 · Total 186.40", no red text.
- Tip emptied, round-up on: **47** each, "Tip 1.60 · Total 188.00", "Rounding up adds 1.60 to the tip".
- An empty tip gives exactly the same card as typing 0, across 154 combinations of bill and people.
- From empty, typing 15 changes the card at once to **53.59**, "Tip 27.96 · Total 214.36".
- "-1" still shows "tip cannot be negative". The opening screen is unchanged (52.19, "Tip 22.37 · Total 208.77").

**Screenshots:** none. No browser was available, so nothing has been seen on a screen.

## Still open
1. **The look on a real phone, and your approval.** A five-minute check on your
   iPhone (the team can put the page on your phone for you). The page opens at
   186.40, 4 people, 12 %:
   - Delete everything in Tip %. Expect **46.60** and "Tip 0.00 · Total 186.40", no red text, and the box still empty.
   - Tick "Round up to whole numbers". Expect **47**, "Tip 1.60 · Total 188.00", "Rounding up adds 1.60 to the tip".
   - Untick it, type 15 in Tip %. Expect **53.59**, "Tip 27.96 · Total 214.36".
   - If your keypad has a comma key, type 2,5 in Tip %. Expect red text, **not** "Tip 0.00". If you see "Tip 0.00", tell us: that is the Safari risk above.

   If all four look right, reply "approved" and this is done.
2. **Reload and Back.** Whether the page still shows the no-tip number when the
   phone reopens it with the tip box already empty was checked in logic only.
   You can try it during the check above: empty the tip box, reload, look at the card.
3. **An error message that is not quite true.** If someone types only "e" or
   "-" in Tip %, the card says "tip cannot be negative", which is wrong for "e".
   We kept the wording on purpose; rewording errors is its own task.
4. **A number that does not add up (already known, not caused by this fix).**
   With a bill of 90.01, 3 people and no tip, the card says 30.00 each and Total
   90.01, but 3 × 30.00 is 90.00. This is the same rounding problem as the
   opening screen (4 × 52.19 = 208.76, card says 208.77), and belongs to that
   separate bug. Your North Star says the app must never show a number that does
   not add up, so we recommend that bug next.
5. **An option you did not ask for, still on offer:** a faint "0" inside the
   empty Tip box, so it visibly reads as "no tip". About 15 minutes, one more
   screenshot to approve. Not built.

## Where it is
Development only. Nothing has been published.
