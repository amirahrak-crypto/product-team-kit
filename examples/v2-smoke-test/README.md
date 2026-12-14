# v2 smoke test: the upgraded agents on a real task

Run on 2026-12-14 against a copy of the `tip-split` demo app, with the v2 agent
definitions. As in the v1 demo, the Claude Code CLI could not sign in inside the
build container, so each agent's prompt (its `agents/*.md` body) ran as a
subagent and the main session acted as conductor. The plugin itself was
validated and installed with the real CLI (`claude plugin validate`,
`claude plugin install`): 6 agents and 7 skills load.

**The request:** "If someone leaves the tip box empty, the app shows an error.
It should just treat it as no tip."

| Step | Who | What happened | File |
|---|---|---|---|
| 1 | Tony, PLAN | Quick lane, no approval needed. 9 criteria in Given/When/Then, including the error path (a typo must still show an error, not a silent zero tip) and the first-use path (a page that opens with the box already empty). Spotted that an existing test asserts the old behaviour and must change. | `artifacts/tony-plan.md` |
| 2 | Christopher, BUILD | One small function in the page script. Changed exactly the one test expectation the plan licensed. Showed the new test fails if the fix is reverted. Listed what he was unsure about (Safari's handling of typos). | `artifacts/christopher-change.diff` |
| 3 | Mike, VERIFY | All 9 criteria PASS with evidence. Planted 5 wrong fixes; his new tests caught all 5. Confirmed the builder's test change was exactly the licensed one. Verdict INCOMPLETE, not PASS: no browser here, so no screenshots. | `artifacts/mike-empty-tip.test.mjs` |
| 4 | Tony, CLOSE | NOT DONE: "nothing is broken; it is unseen". The report gives the owner a five-minute phone check with the exact numbers to expect. | `artifacts/tony-report.md` |
| 5 | Bobby, INTEGRATE (dry run) | For "a button that emails everyone their share", Bobby read current docs and chose the phone's own share menu: no account, no key, no cost, no addresses leaving the app. Wrote a 5-step owner check in plain words, and flagged that the known 1-cent bug must be fixed before numbers go out by email. | `artifacts/bobby-email/` |

**What this run changed in the kit:** two gaps showed up and were fixed before
release. (1) A request that legitimately changes an existing test's expectation
had no clean path, so plans now list *Tests whose expectation this task
changes*, and only those may change. (2) A checker who found nothing wrong but
could not check everything had to say FAIL, so verdicts now include INCOMPLETE.

**Not shown:** Adriana and May (no browser in the container), and the
`/product-team:connect` conversation (it needs a real owner).

## v2.1 refresh test (2026-12-14)

Two refreshed agents on new requests, in `artifacts/v2.1-refresh/`:
- **Tony** on "a button that suggests a fair tip using AI": full lane, an eval
  set of 33 cases with a pass bar of 30, seven must-always rules checked on
  99 of 99 runs, a fallback to a country table, a spending cap, and a cheaper
  no-AI option offered.
- **Bobby** on "let each person pay their share by card": read Stripe's current
  rules, found that friend-to-friend payments are on its prohibited list, and
  recommended a PayPal.Me link with no account, key or server for the product.

Gaps the test found, now fixed: Bobby runs before May; where the eval set and
its sample files live, and who builds them (Mike); an honest "none of these"
integration path; the test-plan file name; optional owner steps.

## v2.2 level test (2026-12-14)

- **Tony at `LEVEL: light`** on "remember my split settings, and add a login":
  estimated about 11 agent runs, size L, said that the login lifts Mike and
  Adriana to standard because it is identity, and offered to build only the
  "remember on this phone" part now (about 5 runs, size M). Plan in
  `artifacts/v2.2-level/`.
- **`/product-team:level`** for a non-technical owner in Hebrew: showed the
  three levels in plain words, how to read `/usage`, recommended standard
  because people are starting to use the app, then changed only the Level line
  and logged the decision.

Gaps found and fixed: what counts as an agent run; that the safety floor lifts
depth and model, not fix rounds; a per-part estimate; outside fees are Bobby's,
in money; how to recommend a level; how an owner tells a subscription from an
API key in `/usage`.
