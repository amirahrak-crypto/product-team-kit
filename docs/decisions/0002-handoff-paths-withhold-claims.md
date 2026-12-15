# 0002 · Hand off file paths, and withhold the builder's claims

- Status: accepted (v2.0)

## Context

Two failure modes recur when one model's output feeds another's. Every
retelling drops detail, so the fourth agent builds on a summary of a summary.
And a checker shown the builder's "this now works because…" tends to confirm
it: the claim anchors the check.

## Decision

- Every handoff names files: the plan, the specs, the design note. Nobody
  retells them. The handoff table in the playbook lists each field and who
  consumes it.
- The checkers (Mike, Adriana, Carmela's review) get the owner's words, the
  plan, and Christopher's CHANGED, HOW TO RUN IT and UNSURE. They **never**
  get his WHAT SHOULD NOW HAPPEN or PROOF. Tony gets everything at CLOSE.

## Consequences

- Each checker forms its own expectation from the criteria, so a wrong
  assumption in the build isn't copied into the check.
- UNSURE still reaches them, so the builder's honest doubts aim the checks.
- The conductor must follow the rule exactly; it is written as a "Never give"
  line in `ship` step 4 so it can't be read as advice.

## Alternatives considered

- **Pass everything and ask checkers to be sceptical.** Instructions to ignore
  what's in context are unreliable.
- **Pass only the diff.** Loses how to run it and what the builder doubted,
  which makes checks slower and blinder.
