# "Round up to whole numbers" is built and the sums check out. Nobody has seen it on a screen yet

**Status: waiting for screenshots and your approval. Not done yet.** The maths is right and well tested. But nobody has looked at the new switch on a real screen, because this environment has no browser. You haven't approved the look, and you can't until someone takes screenshots.

> **SERIOUS: three problems that were already there before this task. This task didn't cause or fix any of them.**
>
> 1. **The opening screen doesn't add up.** It says 52.19 each and a total of 208.77, but 4 × 52.19 = 208.76. That's one cent off, on the first screen anyone sees. It breaks your own rule: "It must never show a number that doesn't add up." You've already asked for this fix as a separate task, and it's next.
> 2. **Clearing the Tip % box shows "tip cannot be negative".** The person typed nothing negative, so the screen says something untrue. (Found by Christopher and Adriana.)
> 3. **Typing 2.5 in People splits between 2 people with no warning.** The box still shows 2.5. (Found by Christopher and Adriana.)
>
> I suggest one small bug task for each. Each would get its own plan and price.

## What it was

You asked: *"Let me round each person's share up to a whole number so nobody has to deal with coins, and show how much extra tip that adds."* Before any work started, you approved two choices: the switch starts **off**, and the rounding money goes **onto the tip**. You asked for the 1-cent bug to be a separate task.

## What we did

There's a new tick box, **"Round up to whole numbers"**, between the Tip % box and the result card. It's off when the page opens. With it off, the card is exactly what it was before. When it's on:

- Everyone pays a whole number. With the starting numbers that's **53** instead of 52.19.
- The tip and the total grow to match: **Tip 25.60 · Total 212.00**.
- A new line says what the rounding added: **"Rounding up adds 3.23 to the tip"**.

The card always adds up to the cent: 4 × 53 = 212.00, and 186.40 + 25.60 = 212.00. The rounding only ever goes up. If the share is already a whole number (100 between 4 with a 20% tip is 30 each), nothing gets added, and the line says so.

| | |
| --- | --- |
| **Who did what** | Tony planned and set the checks before any code existed · Christopher built the switch and the rounding · Mike checked the maths and the page's text with 2 million+ test cases · Adriana checked the screen from the code only (no browser, so no screenshots) |
| **What we touched** | The calculation file (`split.js`): one new piece of maths added, and the existing split left untouched. The page (`index.html`): one tick box, two small style rules so the box isn't stretched across the screen, and the new card text. Mike added two test files. The team notes were updated. Nothing else. |
| **Risk** | Low. It's money, so the checks focused on rounding the right way at the edges. With the switch off, the screen is byte-for-byte what it was before. A saved copy from before the work (the checkpoint "before-round-up") means we can go back at any time. |
| **Took** | About the 1.5 hours planned for the building and checking. Screenshots and your look are still to come. |
| **Proved** | Mike's run: **17 of 18 automatic checks pass, 0 fail**. The 18th is on purpose: it's a "to do" marking a known edge case (see Still open). The syntax check passes. The conductor ran both again and got the same result. **2,000,000** bill / people / tip combinations, plus **20,000** random ones, always added up to the cent. **1,386** input combinations, including empty, zero, negative and nonsense, gave an identical screen to before with the switch off. All six worked examples in the plan gave exactly the planned numbers. Mike also planted the classic rounding mistake (rounding the already-rounded share), and the tests caught it 4 times. |

**Screenshots: none.** No browser exists in this environment, so nobody could take any. These are the eight Adriana needs, at a normal phone width (375) and a small phone width (320). Each shows one state: switch off at the start, switch on at the start, switch on with an already-whole share, and switch on with an error. They'll go in `docs/screenshots/2026-12-14-round-up-shares/`.

## How it stands against the six conditions for "done"

| # | condition | where it stands |
| --- | --- | --- |
| 1 | Does exactly what was asked | **11 of 12 checks met.** The 12th, whether the big number stays the biggest thing and nothing wraps badly on a small phone, needs a real screen and hasn't been checked. |
| 2 | Checks green on Mike's run | The automatic checks are green on Mike's run. The visual check couldn't run (no browser). |
| 3 | No blocker | **None.** Mike marked his verdict FAIL only because the rules don't let him pass something he couldn't see. He found no defect that blocks this. |
| 4 | Screenshots, and you approved the look | **Not met.** There are no screenshots and no approval yet. This is why the task isn't done. |
| 5 | We know what's still open | Yes, all listed below. |
| 6 | Nothing touched outside the task | **Held.** Every changed file is one the plan named or one a team member's role allows. |

## A choice for you before the screenshots: two wording fixes

Adriana read the new wording and found two things worth fixing. Neither is wrong, but each could trip up a tired reader. Changing the wording after you've approved the screenshots would mean taking them again, so it's cheapest to decide now.

1. **"Tip 25.60" already includes the 3.23**, but the next line, "Rounding up adds 3.23 to the tip", can read as 3.23 *on top*. Someone could expect to pay 215.23. The numbers are correct, but the order invites the wrong reading. Adriana suggests: **"Includes 3.23 extra tip from rounding up"**.
2. **"Already whole, so rounding up adds nothing"** is the longest line on the card for the least important news, and it will probably wrap onto two lines on small phones. Adriana suggests: **"No rounding needed"**.

**I recommend both.** They're two wording changes in one line of the page: about 15 minutes for Christopher, then Mike re-runs his checks. If you say yes, it goes back to Christopher before anyone takes screenshots. If you'd rather judge from the screen, we take the screenshots with today's wording.

## Still open

- **Screenshots and your approval.** This is the one thing between this task and "done". It needs a real browser: either one set up in this environment, or you open `index.html` on your own phone. Then Adriana takes the eight screenshots, Mike checks the small-phone layout, and you approve or ask for changes.
- **The two wording fixes** above, waiting for your choice.
- **Three serious problems from before this task**, at the top of this report. Not caused or touched by this work.
- **Absurdly large numbers break the new line.** With the switch on, a tip of 1e306 % shows "NaN" ("not a number") and wrongly says nothing was added. No one at a dinner types this, so it's *worth fixing*, not urgent. Mike left a "to do" test that will go green when it's fixed.
- **Small looks nobody has confirmed yet**, all from Adriana, all minor. The checkbox is the browser's default blue, the only bright colour on a warm screen. Its label is as bold as the field labels, so it may look like a fourth box to fill. There are four lines of same-size text under the big number. All of these wait for the screenshots.
- **Something to think about.** A small bill split many ways makes a big tip: 12.00 between 10 people is 2 each, which adds 8.00. The card says so clearly, so nothing is hidden. Whether to warn about it is your call.
- **Bills with more than two decimals** (like 10.005) add up against the bill rounded to the cent, not the exact figure. It's the same as the existing card, and it's recorded in the team's known-gaps notes.

## Where it is

**Development only**, in this project folder. It isn't saved as a new version, published or shown to anyone. The checkpoint "before-round-up" holds the state from before the work, if you ever want to go back.
