---
name: checkpoint
description: Save a named checkpoint of the project — committed work, uncommitted changes and new files — without touching the branch, the staging area or the working files, so the team (or the founder) can always roll back to it. Used automatically before large or risky tasks and at the start and end of each day.
argument-hint: "<name> [note]"
---

# Save a checkpoint

Arguments: **$ARGUMENTS** (the first word is the name; the rest is an optional
note).

1. If no name was given, use `manual-<YYYY-MM-DD-HHMM>`.
2. Run:

   ```bash
   bash "${CLAUDE_PLUGIN_ROOT}/scripts/checkpoint.sh" <name> "<note>"
   ```

   The script snapshots the project through a throwaway git index and tags the
   snapshot `checkpoint/<name>`. Your branch, your staged changes and your files
   are left exactly as they were. Files your `.gitignore` excludes (`.env`,
   `node_modules`, build output) are **not** in the snapshot — and are never
   touched by a rollback either.

3. If it says the project is not a git repository, tell the founder in one line
   that checkpoints need git, and offer to run `git init` — do not run it
   unasked.
4. Report one line: the checkpoint name and what it holds (clean, or including
   uncommitted changes).

Checkpoints are local tags. They are not pushed anywhere unless the founder
pushes tags themselves.
