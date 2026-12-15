#!/usr/bin/env bash
# Roll the project's files back to a named checkpoint, safely:
#   1. it first saves the current state as checkpoint/before-rollback-<time>,
#      so the rollback itself can be undone;
#   2. it restores the product's files to how they were in the checkpoint, and
#      removes files that did not exist then. Ignored files (.env,
#      node_modules) are never touched;
#   3. it records the result as ONE new commit on the current branch.
# The team's memory is KEPT as it is now, because it explains what happened:
# docs/team/, docs/plans/, docs/reports/ and docs/architecture/decisions/.
# It never rewrites history, never force-pushes, never deletes a branch or tag.
#
# usage: rollback.sh --list
#        rollback.sh --preview <name>
#        rollback.sh <name>
# Works with bash 3.2 (macOS) and later.
set -euo pipefail

git rev-parse --is-inside-work-tree >/dev/null 2>&1 || { echo "not a git repository" >&2; exit 3; }
root="$(git rev-parse --show-toplevel)"; cd "$root"
here="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

# The team's memory: kept as it is now on every rollback.
keep=(':(exclude)docs/team' ':(exclude)docs/plans' ':(exclude)docs/reports' ':(exclude)docs/architecture/decisions')
keep_note="Kept as they are now (the team's memory): docs/team/, docs/plans/, docs/reports/, docs/architecture/decisions/."

ident=()
git config user.name >/dev/null || ident+=(-c user.name=product-team)
git config user.email >/dev/null || ident+=(-c user.email=product-team@localhost)

if [ "${1:-}" = "--list" ] || [ -z "${1:-}" ]; then
  git for-each-ref --sort=-creatordate --format='%(creatordate:format:%Y-%m-%d %H:%M)  %(refname:strip=2)  %(contents:subject)' 'refs/tags/checkpoint/*' \
    | sed 's#  checkpoint/#  #'
  exit 0
fi

preview=0
if [ "$1" = "--preview" ]; then preview=1; shift; fi
name="${1:?checkpoint name}"
tag="checkpoint/$name"
git rev-parse -q --verify "refs/tags/$tag^{commit}" >/dev/null || { echo "no checkpoint named '$name' (try --list)" >&2; exit 4; }
target="$(git rev-parse "$tag^{commit}")"

# Files that exist now (tracked or new, not ignored, outside the team's
# memory) but not in the checkpoint.
extra="$(comm -23 <(git ls-files -co --exclude-standard -- . "${keep[@]}" | sort -u) <(git ls-tree -r --name-only "$target" | sort -u))"

if [ "$preview" = 1 ]; then
  echo "Rolling back to '$name' would change these files (compared with the project as it is now):"
  tmp_index="$(mktemp)"; trap 'rm -f "$tmp_index"' EXIT
  if git rev-parse -q --verify HEAD >/dev/null; then GIT_INDEX_FILE="$tmp_index" git read-tree HEAD; fi
  GIT_INDEX_FILE="$tmp_index" git add -A .
  now_tree="$(GIT_INDEX_FILE="$tmp_index" git write-tree)"
  git diff --stat "$now_tree" "$target" -- . "${keep[@]}" | tail -n 40
  echo "$keep_note"
  exit 0
fi

git symbolic-ref -q HEAD >/dev/null || { echo "not on a branch (detached HEAD): switch to a branch first, so the rollback commit has a home" >&2; exit 5; }

stamp="$(date '+%Y%m%d-%H%M%S')"
n=1; base="$stamp"
while git rev-parse -q --verify "refs/tags/checkpoint/before-rollback-$stamp" >/dev/null; do n=$((n+1)); stamp="$base-$n"; done
"${BASH:-bash}" "$here/checkpoint.sh" "before-rollback-$stamp" "automatic, before rolling back to $name"

git restore --source="$target" --staged --worktree -- . "${keep[@]}"
if [ -n "$extra" ]; then
  while IFS= read -r f; do [ -n "$f" ] && rm -f -- "$f"; done <<< "$extra"
fi
git add -A -- . "${keep[@]}"
if git diff --cached --quiet -- . "${keep[@]}"; then
  echo "rolled back to '$name'. The product's files now match the last commit, so no new commit was needed. Undo with: rollback.sh before-rollback-$stamp"
  echo "$keep_note"
  exit 0
fi
git ${ident[@]+"${ident[@]}"} commit -q -m "Roll back to checkpoint '$name'" -m "The state before this rollback is saved as checkpoint 'before-rollback-$stamp'. $keep_note" -- . "${keep[@]}"
echo "rolled back to '$name' in commit $(git rev-parse --short HEAD). Undo with: rollback.sh before-rollback-$stamp"
echo "$keep_note"
