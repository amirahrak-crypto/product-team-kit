# Walkthrough: the team ships one feature on a tiny app

> Recorded with kit version 1.0, when the team had five agents (Bobby and Carmela
> came later) and called the owner "the founder". The flow and
> the rules it shows are the same today.

The test project is **Tip Split**, a one-page phone app that splits a restaurant bill. It started as two commits: the first version, then `/product-team:kickoff`. The founder then asked for one thing:

> "Let me round each person's share up to a whole number so nobody has to deal with coins, and show how much extra tip that adds."

The main Claude Code session conducted the team through `/product-team:ship`. Each agent's real output is in `transcripts/`, and the project as the team left it is in `tip-split/`.

| Step | Who | What happened | Transcript |
|---|---|---|---|
| 1 | Tony (lead) | Classed it as a feature that touches money, so the founder approves first. Wrote 12 acceptance criteria. **Found a pre-existing bug on the way:** 4 × 52.19 = 208.76, but the card showed 208.77. | `01-tony-plan.md` |
| 2 | Founder | Approved: "Yes, switch starts off, the extra goes onto the tip. Fix the 1-cent bug as a separate task." | (in 01) |
| 3 | Conductor | Saved checkpoint `before-round-up` before any code changed. | `06-rollback-test.md` |
| 4 | Christopher (builder) | Added `roundUpShares()` and the switch. Fuzzed the maths with 200,000 random inputs. Did not declare himself done. | `02-christopher-build.md` |
| 5 | Mike (tests) ‖ Adriana (user view) | Checked **independently**, in parallel. They got the founder's words, Tony's criteria and Christopher's list of changed files, but never Christopher's "it works". Mike: 18 tests, 17 pass, 0 fail, 1 todo, and a NaN on absurd input. Adriana: one line that can be misread, one line that will wrap, and two old input bugs. | `03-mike-verify.md`, `04-adriana-ux.md` |
| 6 | Tony (lead) | Closed against six conditions: **NOT DONE.** There are no screenshots and no founder approval of the look yet, so he wouldn't call it done. Wrote the report and routed each open item to its owner. | `05-tony-close.md`, `tip-split/docs/reports/` |
| 7 | Conductor | Tested rollback on a copy: back to `before-round-up`, 2 tests pass; then undid the rollback, and all 18 tests are back. | `06-rollback-test.md` |

## What this run shows

- **The checkers can't be talked into a pass.** Mike and Adriana never see the builder's claims, only what was asked and what changed.
- **"Done" has a definition, and the lead holds to it.** With no browser available, Tony reported NOT DONE instead of a green tick.
- **The team finds problems nobody asked about:** three pre-existing bugs (a 1-cent mismatch, a wrong error on an empty tip, and 2.5 people being treated as 2) and one overflow edge case. Each is filed as its own task, not slipped into this one.
- **Every risky step can be undone** by a checkpoint, and so can the rollback itself.

## What this run did not show (stated honestly)

- **No browser** was available in the build environment, so there are no screenshots, and criterion 11 (layout at 320 px) is unchecked.
- **Not a live `claude` CLI run.** The CLI couldn't sign in inside the build container, so each agent's prompt (its `agents/*.md` body) was run as a subagent, with the main session acting as conductor. The plugin itself was validated and installed with the real CLI (`claude plugin validate`, `claude plugin install`).
- **The founder's approval was written for the demo**, not given by a real person.
- The finished work is left uncommitted, as the team leaves it for the founder. The git history isn't included in this folder, so the checkpoints referenced here aren't in this copy.

## Try it yourself

```bash
cd examples/demo-walkthrough/tip-split
git init && git add -A && git commit -m "demo as the team left it"
npm test          # 18 tests: 17 pass, 1 todo
claude            # then: /product-team:checkpoint try-it, /product-team:ship <your request>
```
