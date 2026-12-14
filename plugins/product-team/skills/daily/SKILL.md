---
name: daily
description: Run today's iteration — Tony reads what is open and proposes at most three tasks, the founder approves, each approved task goes through /product-team:ship with a checkpoint where it matters, and the day ends with one short summary in the founder's language.
argument-hint: "[today's goal, optional]"
disable-model-invocation: true
---

# Today's iteration

A product gets built in small, finished days, not in one long run. Each day:
one plan, a few tasks taken all the way to DONE (or honestly not), a checkpoint
the founder can return to, and one page saying where things stand.

Today's goal from the founder: **$ARGUMENTS**

## 1 · Plan the day

Call `product-team:tony` with `MODE: DAY`, today's date, the goal above
verbatim (or "none given"), and tell him to read `docs/team/status.md`, the last
three reports in `docs/reports/`, and `docs/team/known-gaps.md`.

Show the founder his TODAY block and TASKS list, and ask them to approve, cut or
reorder it. **Wait.** Their answer is the day's scope; nothing else gets built
today. If they add a task, it goes through the same flow.

## 2 · Start-of-day checkpoint

Run the `product-team:checkpoint` skill with the name `day-<YYYY-MM-DD>-start`.
This is the point the founder can always come back to if the day goes wrong.

## 3 · Run each task

For each approved task, in order, run the `product-team:ship` skill with the
task's words. Between tasks, give the founder one line: the task, DONE / NOT
DONE / AWAITING YOUR APPROVAL, and the report path.

- If a task ends NOT DONE after two fix rounds, **do not start the next task
  that depends on it.** Ask the founder whether to roll back that task (offer
  `/product-team:rollback` to its checkpoint) or leave it open.
- A visual task that is waiting for the founder's approval does not block the
  next task, unless the next one builds on the same screen.

## 4 · Close the day

1. Have Tony append to `docs/team/status.md` under today's date: what was done,
   what is waiting for the founder, what is still open, and the first task for
   tomorrow.
2. Run the `product-team:checkpoint` skill with the name `day-<YYYY-MM-DD>-end`.
3. Tell the founder, in their language, in at most six lines: what is DONE
   today, what is waiting for them (with exactly what to look at), what broke or
   stayed open, and the checkpoint names they can return to.
