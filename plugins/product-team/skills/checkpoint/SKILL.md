---
name: checkpoint
description: "Saves a named checkpoint of the project (committed work, uncommitted changes and new files) as a local git tag, without touching the branch, the staging area or the files, so the work can be rolled back to it. Use before large or risky changes, at the start and end of a work day, or when the owner asks to save a restore point (\"save a checkpoint\", \"שמור נקודת חזרה\")."
argument-hint: "<name> [note]"
license: MIT
compatibility: Needs git and bash.
---

# Save a checkpoint

Arguments: **$ARGUMENTS** (the first word is the name; the rest is an optional
note).

`${CLAUDE_PLUGIN_ROOT}` is this plugin's folder, two levels above this
skill's folder. If it appears unexpanded (outside Claude Code), use that path.

1. If no name was given, use `manual-<YYYY-MM-DD-HHMM>`.
2. Run:

   ```bash
   bash "${CLAUDE_PLUGIN_ROOT}/scripts/checkpoint.sh" <name> "<note>"
   ```

   The script snapshots the project through a throwaway git index and tags the
   snapshot `checkpoint/<name>`. Your branch, your staged changes and your files
   are left exactly as they were. Files your `.gitignore` excludes (`.env`,
   `node_modules`, build output) are **not** in the snapshot, and are never
   touched by a rollback either. The script writes nothing in the project: the
   tags are the record, listed by `rollback.sh --list`.

3. If it says the project is not a git repository, tell the owner in one line
   that checkpoints need git, and offer to run `git init`. Do not run it
   unasked.
4. Report one line: the checkpoint name and what it holds (clean, or including
   uncommitted changes).

Checkpoints are local tags. They are not pushed anywhere unless the owner
pushes tags themselves.
