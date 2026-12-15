---
name: ship
description: "Runs one product request through the whole team, end to end: the lead (Tony) frames it and writes acceptance criteria, the designer, integrations guide and architect step in where needed, the builder (Christopher) builds, the verifier (Mike) and user view (Adriana) check independently, and Tony decides DONE and writes the owner's report. Use when the owner asks the team to build, fix or change something in the product (\"have the team add…\", \"ship…\", \"תבנו לי…\")."
argument-hint: "<what you want, in your own words>"
license: MIT
compatibility: Best in Claude Code or Cowork, where the team's agents run separately; elsewhere one assistant plays the roles in turn (solo mode).
---

# Ship one request through the team

You are the **conductor**. The agents (`product-team:tony`, `product-team:may`,
`product-team:bobby`, `product-team:carmela`, `product-team:christopher`,
`product-team:mike`, `product-team:adriana`) do the
work. You call them in order, give each exactly what the playbook says, and
never do their jobs yourself. Subagents do not see this conversation: whatever
an agent needs must be in the prompt you give it, and the best way to give it is
a **file path**, not your retelling.

The request: **$ARGUMENTS**

If the request is empty, ask for it in one line and stop.

## Before anything

0. **Can you call the agents?** If you have no tool for calling subagents, or
   calling `product-team:tony` fails with "not found" (Claude chat, other
   apps), run the whole flow in solo mode: read `references/solo-mode.md` in
   this skill's folder first and follow it at every step below.
1. If `PRODUCT.md` or `docs/team/playbook.md` is missing, say in one line that
   the team is not set up here, and run the `product-team:kickoff` skill first.
2. Read `docs/team/playbook.md` (the project's copy wins over this skill and
   over the agents' own defaults) and *Working with the owner* in `PRODUCT.md`.
   Every message you write to the owner follows that section: its language, its
   depth, how often it asks. If a section the flow relies on is missing (an
   older setup: no *Working with the owner*, no level table), use the plugin's
   `templates/` defaults for it and say so once in the report. If the project's
   playbook carries an older version line than the plugin's
   `templates/playbook.md` (or none), say once in the report that a newer
   playbook exists and the project's copy was kept.
3. **The level.** Take **Level** from *Working with the owner* (standard if
   blank). If the request itself names a level for this task ("light: …",
   "do this one thoroughly"), use that one for this task only. From the
   level's row in the playbook table, every agent call below gets: the
   `model` and `effort` for that level as call parameters (none on standard),
   and a first line in its prompt, `LEVEL: <level>`. Where a task touches
   identity, permissions, money or users' data, Mike and Adriana get at least
   standard. Keep a count of every agent call for the report.
4. **The direct lane.** A question, an explanation, or a copy change the owner
   dictated word for word: answer or do it yourself, and say so. The team is for
   work whose result the owner has to be able to trust.

## The flow

```
1  tony  PLAN     → plan file · lane · criteria AC-n · approval needed?
1b bobby  INTEGRATE ← only when RUNS says "bobby first"
1c carmela DESIGN    ← only when RUNS says "carmela first": structure, data, decisions hard to undo
1d may    DESIGN    ← only when RUNS says "may first" (after Bobby and Carmela)
2  the owner      ← ONE message: questions + approval + direction, then WAIT
2a connect        ← the owner's hand steps, one at a time
2b checkpoint     ← CHECKPOINT FIRST: yes
3  christopher    ← the plan file (+ the spec file)
4  mike ‖ adriana ‖ carmela REVIEW ← the owner's words + the plan file + CHANGED, HOW TO RUN IT, UNSURE
5  blocker?       → fix loop, at most two rounds
6  tony  CLOSE    → verdict + report
7  the owner      ← the report, shaped by their profile
```

### 1 · Tony, PLAN

Call `product-team:tony` with: `MODE: PLAN`, the owner's request **verbatim**,
and today's date. Keep his whole output.

### 1b · Bobby, INTEGRATE (only if RUNS says "bobby first")

Call `product-team:bobby` with the owner's request, the plan file path, and
"read the current docs, write the spec, the owner's steps and the test plan".
Bobby's COST, OWNER-ONLY, NEEDS A DECISION and DATA THAT LEAVES THE PRODUCT go
into the message in step 2: anything about money, terms or users' data is the
owner's call, asked there.

### 1c · Carmela, DESIGN (only if RUNS says "carmela first")

Call `product-team:carmela` with `MODE: DESIGN`, the owner's request, the plan
file path, and Bobby's spec path if Bobby ran. Carmela's FOR THE OWNER and NEEDS THE
OWNER lines go into the message in step 2: a paid service, a tool to install,
or a developer owner's choice between her options.
Her FOR TONY lines go back to Tony before step 2 (he narrows a criterion or
asks the owner; he never fills a gap silently). Her FOR CHRISTOPHER lines go to
Christopher in step 3, her FOR MIKE lines and PROPOSED GATE to Mike in step 4
(he adds the gate to `gates.md` and writes its test). If she
says NEEDS A RE-RUN, call her again once the missing spec or answer exists,
before Christopher builds that part.

### 1d · May, DESIGN (only if RUNS says "may first")

Call `product-team:may` with the owner's request, the plan file path, Bobby's
STATES FOR MAY AND ADRIANA if he ran, Carmela's design note path if she ran, and "explore directions; do not specify
yet". If the lane is `full` or the level is thorough, call `product-team:adriana` on May's mockups
before showing the owner, and pass any blocker or serious finding back to May
once.

### 2 · One message to the owner (only if something needs them)

If the request came from `daily` with the owner's answers already given, do
not ask those again; use them.

Combine into **one** message, in their language: Tony's FOR THE OWNER block,
his QUESTIONS (each with its recommended answer), the approval he asked for and
why, May's directions with her recommendation, and Tony's COST line whenever
the size is L, the lane is full, or he thinks the level is too light for the
risk (then with his suggestion). Then **wait**.

- Their answer sets the scope. A "no" ends the task; say so in one line.
- If May ran, call her again with the chosen direction, for the spec.
- If an answer changes the criteria, call Tony in PLAN mode again with the
  answer, so the plan file stays the single truth.

If nothing needs the owner, do not ask anything. Carry on.

### 2a · The owner's hand steps

If Bobby wrote owner steps that the build needs before it can be tested (a
test key, a consent), run the `product-team:connect` skill now: it walks the
owner through them one at a time and waits for them. Steps the build does not
need yet (going live, a DNS change) wait until after CLOSE. Never ask for a
secret in the chat.

### 2b · Checkpoint

If Tony says `CHECKPOINT FIRST: yes`, run the `product-team:checkpoint` skill
with a name like `before-<slug>` before any code changes.

### 3 · Christopher

Call `product-team:christopher` with: the plan file path, May's spec,
Bobby's integration spec, Carmela's design note and FOR CHRISTOPHER lines if
any, and "build exactly this plan". Not your own summary of it.

### 4 · Mike ‖ Adriana ‖ Carmela, in parallel, in one message

What they are **given** is what makes them independent:

- **Give:** the owner's request verbatim · the plan file path · Christopher's
  CHANGED list, HOW TO RUN IT and UNSURE ABOUT.
- **Never give:** his WHAT SHOULD NOW HAPPEN, his PROOF, or any claim that it
  works. They reproduce; they do not read his results.

Call `product-team:mike` always, with `MODE: VERIFY`, Bobby's test plan and
*Privacy* list and Carmela's FOR MIKE lines and PROPOSED GATE if there are any. Call `product-team:carmela` with
`MODE: REVIEW`, the plan file, her design note and the same CHANGED list. Call `product-team:adriana` only if something
a user can see changed, and add the spec and mockup paths, and Bobby's STATES
FOR MAY AND ADRIANA, if there are any. Carmela reviews whenever she designed
the task, or when RUNS says `carmela review` (on light, only then).

After the checkers return, run `git diff --stat` and compare it with
Christopher's CHANGED list: a product file changed by a checker is sent back to
that checker and reverted, never kept. The checkers are told not to edit
product code, and this is how that is checked.

### 5 · The fix loop

If any checker returns a **blocker**: call Christopher with **their FINDINGS
blocks, verbatim**, and nothing else from them. Carmela's FOR OTHERS lines go
to the agent they name, at the same time. A finding Christopher DISPUTES stays
open and goes to Tony at CLOSE. Then call Mike (and Adriana, if
anything visible, and Carmela, if she reviewed) again, on **everything**, not just the fix, with the same
inputs as step 4 plus the new CHANGED list.

On **light**, the first round is the only automatic one: before a second,
tell the owner in two lines what is still broken and that another round costs
about as much as the first, and wait for their yes.

**Two failed rounds is the limit.** Then go to CLOSE: Tony explains to the owner
what was tried, why it is not working, and the options, including
`/product-team:rollback` to the checkpoint.

### 6 · Tony, CLOSE

Call `product-team:tony` with `MODE: CLOSE`, the request, the plan file path,
any risk the owner accepted for this task in `docs/team/decisions.md`,
Christopher's **full** output (all of it, now that checking is over, with
anything he DISPUTED), Mike's, Adriana's and Carmela's full outputs, May's
RULES I WOULD CHANGE if she ran, and the work used: the level, your count of agent
calls by agent, and the fix rounds.

### 7 · The owner

Show them Tony's FOR THE OWNER block and the report path. If the verdict is
AWAITING YOUR APPROVAL, say exactly which screenshots to look at.

If the task is NOT DONE because of a **high** security risk that the fix
rounds didn't close, say what could happen in Mike's words and ask one
question: fix it in a new round, or, only if the owner wants, accept that
risk. Acceptance counts only in the owner's own words. Record it in
`docs/team/decisions.md` (date, the finding, their words, when to look again),
then call Tony in `MODE: CLOSE` once more with it. Never suggest accepting. Add one line
to `docs/team/status.md` under today's date: the task, the verdict, the report
(you and Tony are the only writers of that file).
When the owner approves, record it in `docs/team/decisions.md` when it settles
something for the future.

## Rules you hold the team to

- **Whoever wrote it does not declare it done.** You do not either.
- **Evidence, not claims.** A PASS without evidence is NOT TESTED.
- **You never edit product code during this flow.** If an agent fails or returns
  nothing, say so and run it once more; do not do its job.
- **Nothing is deployed, pushed, published or promoted.** Say where the change
  is.
- **Ask the owner at most twice:** once up front, once for the visible result.
  (On light, a second fix round is the one exception.)
- **Never raise the level on your own.** If the level looks too light for the
  risk, say so up front with Tony's suggestion; the owner chooses.
