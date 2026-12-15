---
name: daily
description: "Runs today's iteration: the lead (Tony) reads what is open and proposes at most three tasks, the owner approves once, each task goes through the ship flow with checkpoints where they matter, and the day ends with one short summary in the owner's language. Use when the owner asks to plan or run today's work (\"what do we do today\", \"run the day\", \"מה עושים היום\")."
argument-hint: "[today's goal, optional]"
license: MIT
compatibility: Best in Claude Code or Cowork, where the team's agents run separately; elsewhere one assistant plays the roles in turn (solo mode). Checkpoints need git.
---

# Today's iteration

A product gets built in small, finished days: one plan, a few tasks taken all
the way to DONE (or honestly not), a checkpoint the owner can return to, and
one page saying where things stand.

Today's goal: **$ARGUMENTS**

Can't call the agents (no subagent tool, or "not found")? Follow
`../ship/references/solo-mode.md` from this skill's folder for the whole day.

## 1 · Plan the day

Call `product-team:tony` with `MODE: DAY`, `LEVEL: <the Level in PRODUCT.md>`,
today's date and the goal above verbatim (or "none given"). Show the owner his TODAY block and TASKS, and ask
them once to approve, cut or reorder, **together with** his QUESTIONS FOR TODAY
(the approvals and answers the tasks will need, each with his recommendation), so the rest of the day can run without
interrupting them. **Wait.** Their answer is the day's scope.

## 2 · Start-of-day checkpoint

Run the `product-team:checkpoint` skill with `day-<YYYY-MM-DD>-start`.

## 3 · Run each task

For each approved task, in order, run the `product-team:ship` skill with the
task's words and the owner's answers from step 1, so ship does not ask again
what was already answered. Between tasks, one line: the task, DONE / NOT DONE /
AWAITING YOUR APPROVAL, and the report path.

- A task NOT DONE after two fix rounds: do not start a task that depends on it.
  Ask whether to roll that task back or leave it open.
- A visual task awaiting approval does not block the next one, unless the next
  builds on the same screen.

## 4 · Close the day

1. Append to `docs/team/status.md` under today's date yourself: done, waiting
   for the owner, still open, and the first task for tomorrow (from Tony's
   reports; you need no further agent call for this).
2. Run the `product-team:checkpoint` skill with `day-<YYYY-MM-DD>-end`.
3. Tell the owner, in their language, in at most six lines: what is DONE, what
   is waiting for them (exactly what to look at), what broke or stayed open,
   and the checkpoint names they can return to, plus one line on the work
   used today (level, agent runs, and that `/usage` has the exact figure).
