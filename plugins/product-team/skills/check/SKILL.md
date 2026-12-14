---
name: check
description: Have Mike (and Adriana, if anything visible changed) independently check work that already exists, such as a developer's own uncommitted changes or a branch, against acceptance criteria. Tony writes the criteria first from what the owner says the change is for. Use when the user wrote the code themselves and wants the team to verify it ("check my changes", "review this before I merge").
argument-hint: "<what the change is meant to do> [--base <branch>]"
disable-model-invocation: true
---

# Check existing work

For developers and teams who build themselves and want the independent check.
The rule still holds: the checkers judge against criteria written **before**
they look at the code, not against the author's description of it.

What the change is meant to do: **$ARGUMENTS**

0. **The level.** As in `product-team:ship`: take it from `PRODUCT.md`, pass
   each agent the level's model and effort and a first line `LEVEL: <level>`.
1. **Find the change.** If `--base <branch>` was given, use
   `git diff --name-only <branch>...HEAD`; otherwise the uncommitted changes
   (`git status --porcelain`). If there is nothing to check, say so and stop.
2. **Criteria first.** Call `product-team:tony` with `MODE: PLAN`, the owner's
   description verbatim, today's date, and: "This change already exists. Write
   the plan file and acceptance criteria from the description only. Do not read
   the changed files." If the description is too thin to write criteria from,
   ask the owner one question, with a recommended answer, and wait.
3. **Check.** Call `product-team:mike` with: the owner's description, the plan
   file path, the list of changed files, and how to run the product (from
   `docs/team/gates.md`). Call `product-team:adriana` too, in the same message,
   if any changed file affects what a user sees, and `product-team:carmela` with
   `MODE: REVIEW` and no design note (she reviews against
   `docs/architecture/rules.md` and the existing structure) if the change adds a
   module, a dependency or a data change, or the level is thorough.
4. **Close.** Call Tony in `MODE: CLOSE` with everything. There is no builder
   summary; say so.
5. **Tell the owner** the verdict, every blocker and serious finding, the
   tests Mike added, and the report path. Do not fix anything: the owner
   decides who changes the code.
