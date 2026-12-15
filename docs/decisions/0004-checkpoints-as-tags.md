# 0004 · Checkpoints are tags; a rollback is a commit that keeps the team's memory

- Status: accepted (v2.4; supersedes the v2.2 checkpoint log file)

## Context

Non-technical owners need a safe "save point" and "go back" that can't lose
work. v2.2 kept a `checkpoints.md` log, which itself changed the tree (so a
checkpoint made the tree dirty) and, on rollback, was rolled back with
everything else. A rollback also erased the team's plans, reports and
decisions, so the next run repeated settled questions.

## Decision

- A checkpoint writes the working tree to a throwaway index, commits it
  without moving the branch, and tags it `checkpoint/<name>`. No file is
  written; the tags are the record.
- A rollback first saves a `before-rollback` checkpoint, then restores the
  product's files from the target and leaves `docs/team/`, `docs/plans/`,
  `docs/reports/` and `docs/architecture/decisions/` as they are. It records
  one new commit, never resets or force-pushes, and refuses a detached HEAD.
- Tag names are checked with `git check-ref-format`; the scripts run on bash
  3.2 (macOS) and later.

## Consequences

- Every step can be undone, including the rollback itself.
- The team remembers why it went back.
- Tags are local until pushed, which is the right default for save points.

## Alternatives considered

- **Branches per checkpoint.** Clutters the owner's branch list.
- **`git stash`.** Easy to lose, and not visible as named points.
- **`git reset --hard`.** Destroys history; never acceptable for this user.
