---
name: rollback
description: Roll the project back to a saved checkpoint — after first saving the current state, so the rollback itself can be undone. Never rewrites history. Use when the founder asks to undo, go back, restore an earlier version, or when a task failed twice and the founder chooses to return to its checkpoint.
argument-hint: "[checkpoint name]"
disable-model-invocation: true
---

# Roll back to a checkpoint

Requested checkpoint: **$ARGUMENTS**

A rollback changes the founder's files, so it always goes through these steps,
in order, with the founder's yes in the middle.

1. **List** the checkpoints:

   ```bash
   bash "${CLAUDE_PLUGIN_ROOT}/scripts/rollback.sh" --list
   ```

   If no name was given, propose the most recent one that is not a
   `before-rollback-*` checkpoint, and say why.

2. **Preview** what would change:

   ```bash
   bash "${CLAUDE_PLUGIN_ROOT}/scripts/rollback.sh" --preview <name>
   ```

3. **Ask the founder**, in their language, in a few lines: which checkpoint
   (when it was taken and what it was), how many files would change, and that
   the current state will be saved first as `before-rollback-<time>` so this can
   be undone. **Wait for a clear yes.** Anything else means no.

4. **Roll back:**

   ```bash
   bash "${CLAUDE_PLUGIN_ROOT}/scripts/rollback.sh" <name>
   ```

   The script saves the current state as a checkpoint, restores every file to
   the checkpoint, removes files that did not exist then (never ignored files
   such as `.env`), and records the result as one new commit on the current
   branch. It never rewrites history, never force-pushes, never deletes a branch
   or a tag.

5. **Check it:** run the fastest gates from `docs/team/gates.md` (typecheck and
   unit tests) and report their real numbers. A rollback that leaves the gates
   red is a finding, not a success.

6. **Tell the founder:** what was rolled back, the gate results, and the exact
   command to undo it (`/product-team:rollback before-rollback-<time>`). Add a
   line to `docs/team/status.md` under today's date.

If the founder has pushed the project somewhere shared, remind them that the
rollback commit is only local until they push it.
