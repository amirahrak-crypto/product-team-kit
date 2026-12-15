# Solo mode: the team without its agents (v2.4)

> Recorded on 2026-12-15 with the first draft of 2.4's solo mode, on a copy of
> the `tip-split` app from [the demo walkthrough](../demo-walkthrough/WALKTHROUGH.md).

**The question:** in Claude chat, Codex or VS Code the plugin's agents can't
run, so one assistant has to play every role. Does the team's discipline hold?

**The request:** "light: when the tip field is left empty, show 'No tip' under
the total instead of '0%'."

**What happened.** One assistant, with no way to call subagents, followed the
`ship` skill and `references/solo-mode.md`:

| Step | Role | What happened | File |
|---|---|---|---|
| 1 | Tony, PLAN | Found that the request rested on a wrong premise: the page never showed "0%", it showed a red error. Classed it as money, so the full lane and the owner's approval, even at the light level. 9 criteria. | `artifacts/plan.md` |
| 2 | Christopher, BUILD | Changed the page only, moved the one test the plan licensed, and showed the new tests fail without the fix. | `artifacts/change.diff` |
| 3 | Adriana, USER VIEW | No browser: reviewed the page from its source and said so. Criterion AC-8 (how it looks on a phone) stays NOT TESTED. | `artifacts/team-memory.diff` |
| 4 | Mike, VERIFY | 6 more tests, 25 pass, 0 fail. Planted four bugs; one survived until he added a large-bill test, then all four were caught. Verdict INCOMPLETE. | `artifacts/change.diff` |
| 5 | Tony, CLOSE | **AWAITING YOUR APPROVAL**, not DONE: nothing failed, but nobody has seen it on a screen. The report says it was checked in solo mode. | `artifacts/report.md` |

**What it taught the kit.** The run listed 11 places where the solo-mode text
still assumed separate agents. 2.4 fixed them before release: Mike's checks are
now written into the plan **before** the build (time order is the
independence that survives), Adriana goes first and sees only the product
files, planted bugs go on a copy, and a terminal without a browser gets a clear
"what to look at on your phone" step instead of a pretend visual check.

A first-run test of `/product-team:start` ran the same way and cut its answer
to one next step and one question.
