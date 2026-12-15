---
name: level
description: "Shows or changes how much the product team works, and so how much of the owner's plan or money it uses (light, standard or thorough), and how to see what it has used. Use when the owner asks about the team's cost or usage, wants it cheaper, faster, more careful or more thorough, or names a level (\"how much is this costing me\", \"כמה זה עולה לי\")."
argument-hint: "[light | standard | thorough]"
license: MIT
---

# How much the team works

What the owner said: **$ARGUMENTS**

Read *Working with the owner* in `PRODUCT.md` (their language, their profile,
the current **Level**) and the section *How much the team works: the level* in
`docs/team/playbook.md`. If either is missing, say so in one line and suggest
`/product-team:kickoff`.

## If they did not name a level

Show, in their language and at their profile's depth, in at most ten short
lines:

- the current level, in one plain sentence;
- the three levels, one line each: what the team does differently and roughly
  how much it uses compared with standard. For a non-technical owner, no model
  or effort names: say "a lighter and cheaper model", "a stronger and more
  expensive one", "fewer checks", "more checks";
- what no level removes (the independent check, the tests, their approvals,
  and every check on anything that touches sign-in, permissions, money or
  users' data);
- where to see the real usage: type `/usage` in Claude Code. On a
  subscription it shows how much of the plan is used and how much went to
  subagents and plugins (that is the team). On an API key it shows an
  estimated cost. If they don't know which they have: bars of "how much is
  used" mean a subscription; a cost in dollars means an API key.

Then ask which level they want, with your recommendation: **light** while
nobody but the owner uses it and they are trying ideas; **standard** once real
people use it; **thorough** before a launch, and for anything with money or
users' data. Base it on `docs/team/status.md` and what they said. One question, nothing else.

## If they named one (or answer the question)

1. Write it into `PRODUCT.md`, the **Level** line only. Change nothing else.
2. Record it in `docs/team/decisions.md`, in that table's own columns: the
   date, the change of level, their words, their reason if they gave one.
3. Confirm in one or two lines what changes from the next agent call.

A level for **one task only** ("do this one thoroughly") is not written here:
the conductor of that task uses it and the file stays as it is.

## For a developer owner, add one line each

- The level sets the `model` and `effort` passed on each agent call. Claude
  Code applies a per-call effort from v2.1.292. If
  `CLAUDE_CODE_SUBAGENT_MODEL_FORCE` is set, only the depth changes.
- A hard ceiling for unattended runs on an API key: `claude -p
  --max-budget-usd <amount>`.
