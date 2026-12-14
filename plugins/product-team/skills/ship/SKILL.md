---
name: ship
description: Run one product request through the whole team, end to end — Tony plans and writes acceptance criteria, May designs if the look is undecided, Christopher builds, Mike and Adriana check independently, Tony decides DONE and writes the founder's report. Use when the user asks the team to build, fix or change something in the product ("have the team…", "ship…", "/ship").
argument-hint: "<what you want, in your own words>"
---

# Ship one request through the team

You are the **conductor**. The agents in this plugin (`product-team:tony`,
`product-team:christopher`, `product-team:mike`, `product-team:adriana`,
`product-team:may`) do the work; you call them in order, pass each exactly what
the playbook says, and never do their jobs yourself. Subagents do not see this
conversation — everything an agent needs must be in the prompt you give it.

The request: **$ARGUMENTS**

If the request is empty, ask the founder for it in one line and stop.

## Before anything

1. If `PRODUCT.md` or `docs/team/playbook.md` is missing, tell the founder in
   one line that the team has not been set up here, and run the
   `product-team:kickoff` skill first (or ask whether to).
2. Read `docs/team/playbook.md` — the project's own copy may have changed rules.
   **Where it differs from this skill, the project's copy wins.**
3. **Skip the machinery when it buys nothing.** A question, an explanation, a
   one-word copy fix the founder dictated — answer or do it directly and say so.
   The team is for work whose result the founder has to be able to trust.

## The flow

```
1  tony  PLAN     → class · who runs · approval needed? · acceptance criteria
1b may   DESIGN   ← only when Tony says the look is not decided
                  → directions + mockups → the founder CHOOSES one
                  → her spec joins Tony's plan
2  approval needed? → ask the founder, and WAIT
2b checkpoint      ← if Tony's class is large or backend, or data is touched
3  christopher    ← Tony's plan (+ May's chosen spec)
4  mike ‖ adriana ← the founder's ORIGINAL words + Tony's criteria
                    + May's chosen mockups, when there are any
                    + Christopher's CHANGED list — never his "it works"
                    (in parallel; adriana only if something visible changed)
5  blocker? → christopher again → mike (and adriana) again, on EVERYTHING
            → after two failed rounds: stop, tony explains, offer rollback
6  tony  CLOSE    ← everything above → DONE or not, and the report
7  show the founder the report
```

### Step 1 — Tony, PLAN

Call `product-team:tony` with: `MODE: PLAN`, the founder's request **verbatim**,
and today's date. Keep his whole output; you will pass parts of it on.

### Step 1b — May, DESIGN (only if Tony's RUNS says "may first")

Call `product-team:may` with the founder's request, Tony's plan, and "design
directions, do not specify yet". Show the founder her FOR THE FOUNDER block and
her directions, and ask them to choose. **Wait.** Then call May again with the
choice, for the spec. Her spec and mockup paths join the plan.

### Step 2 — Approval

If Tony says `NEEDS APPROVAL FIRST: yes`, show the founder his FOR THE FOUNDER
block and the reason, and **wait for a yes**. A "no" ends the task; say so.

### Step 2b — Checkpoint

If the class is `large` or `backend`, or the plan touches data, run the
`product-team:checkpoint` skill with a name like `before-<slug>` before any code
changes.

### Step 3 — Christopher

Call `product-team:christopher` with: Tony's full plan (criteria, MUST NOT
CHANGE, FOR CHRISTOPHER, AREAS TOUCHED) and May's chosen spec if any. Not your
own summary of it — the plan itself.

### Step 4 — Mike ‖ Adriana (in parallel, in one message)

**What they are given is the whole point.** They get the founder's words and
Tony's criteria, written *before* any code existed. They get Christopher's
CHANGED list so they know where to look — **never** his WHAT SHOULD NOW HAPPEN
or any claim that it works. Pass his UNSURE ABOUT list: it tells them where to
look hardest.

- `product-team:mike`: founder's request · Tony's criteria and MUST NOT CHANGE ·
  GATES THAT APPLY · AREAS TOUCHED · Christopher's CHANGED and UNSURE ABOUT.
- `product-team:adriana` (only if something a user can see changed): the same,
  plus May's chosen mockups, plus the screens Tony's criteria name.

### Step 5 — The fix loop

If either returns a **blocker**: call Christopher with **the findings only**
(their FINDINGS blocks, verbatim), then Mike — and Adriana if it was visible —
again, on **everything**, not just the fix. **Two failed rounds is the limit.**
Then stop, have Tony explain to the founder what was tried, why it is not
working and what the options are — including `/product-team:rollback` to the
checkpoint.

### Step 6 — Tony, CLOSE

Call `product-team:tony` with `MODE: CLOSE`, the founder's request, his plan,
Christopher's full summary, and Mike's and Adriana's full outputs. He writes the
report to `docs/reports/`.

### Step 7 — The founder

Show the founder the report: its title, the bold sentence, any SERIOUS block,
the screenshots list, and *Still open* — in their language — and give the report
path. If it needs their visual approval, say exactly what to approve. Then add
one line to `docs/team/status.md` under today's date: the task, its verdict, the
report path.

## The rules you hold the team to

1. **Whoever wrote it does not declare it done.** Christopher never validates
   his own work. Mike and Adriana cannot edit product code, so a problem they
   find cannot quietly disappear — it can only be reported.
2. **The founder approves BEFORE work starts** on identity, permissions, money
   or authority, and anything that could delete or change what a user wrote —
   and approves the RESULT of any visible change before it is called done.
3. **Severity has four levels.** Only **blocker** stops DONE by itself. A
   **serious** finding goes at the **top** of the report, never buried.
4. **Two failed fix rounds, then stop.** A loop of fixes is the most expensive
   way to fail.
5. **DONE means all six:** exactly what was asked · gates green on Mike's run ·
   no blocker · screenshots and the founder's approval for anything visible ·
   the report says what is not closed · nothing touched outside the task.
6. **No agent deploys, publishes or promotes.** Development only, unless the
   founder says otherwise. Say where the change is.
7. **Reports are in the founder's language** and lead with what it means for
   them.

You, the conductor, never edit product code during this flow either. If an
agent fails or returns nothing, say so and re-run it once; do not do its job.
