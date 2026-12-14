#!/usr/bin/env bash
# Roll the project's files back to a named checkpoint — safely:
#   1. it first saves the current state as checkpoint/before-rollback-<time>,
#      so the rollback itself can be undone;
#   2. it restores every file to how it was in the checkpoint, and removes files
#      that did not exist then (ignored files — .env, node_modules — are never
#      touched);
#   3. it records the result as ONE new commit on the current branch.
# It never rewrites history, never force-pushes, never deletes a branch or tag.
#
# usage: rollback.sh --list
#        rollback.sh --preview <name>
#        rollback.sh <name>
set -euo pipefail

git rev-parse --is-inside-work-tree >/dev/null 2>&1 || { echo "not a git repository" >&2; exit 3; }
root="$(git rev-parse --show-toplevel)"; cd "$root"
here="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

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

# Files that exist now (tracked or new, not ignored) but not in the checkpoint.
extra="$(comm -23 <(git ls-files -co --exclude-standard | sort -u) <(git ls-tree -r --name-only "$target" | sort -u))"

if [ $preview = 1 ]; then
  echo "Rolling back to '$name' would change these files (compared with the project as it is now):"
  tmp_index="$(mktemp)"; trap 'rm -f "$tmp_index"' EXIT
  git rev-parse -q --verify HEAD >/dev/null && GIT_INDEX_FILE="$tmp_index" git read-tree HEAD
  GIT_INDEX_FILE="$tmp_index" git add -A .
  now_tree="$(GIT_INDEX_FILE="$tmp_index" git write-tree)"
  git diff --stat "$now_tree" "$target" | tail -n 40
  exit 0
fi

stamp="$(date '+%Y%m%d-%H%M%S')"
n=1; base="$stamp"
while git rev-parse -q --verify "refs/tags/checkpoint/before-rollback-$stamp" >/dev/null; do n=$((n+1)); stamp="$base-$n"; done
bash "$here/checkpoint.sh" "before-rollback-$stamp" "automatic, before rolling back to $name"

git restore --source="$target" --staged --worktree -- . 2>/dev/null || git checkout "$target" -- .
if [ -n "$extra" ]; then
  while IFS= read -r f; do [ -n "$f" ] && rm -f -- "$f"; done <<< "$extra"
fi
# The restore also rewound the checkpoint log; write today's two lines back.
log="docs/team/checkpoints.md"
if [ -f "$log" ]; then
  printf -- '- **before-rollback-%s** · %s · automatic, before rolling back to %s\n- rolled back to **%s** · %s\n' "$stamp" "$(date '+%Y-%m-%d %H:%M')" "$name" "$name" "$(date '+%Y-%m-%d %H:%M')" >> "$log"
fi
git add -A .
if git diff --cached --quiet; then
  echo "nothing to change — the project already matches '$name'"
  exit 0
fi
git "${ident[@]}" commit -q -m "Roll back to checkpoint '$name'" -m "The state before this rollback is saved as checkpoint 'before-rollback-$stamp'."
echo "rolled back to '$name' in commit $(git rev-parse --short HEAD). Undo with: rollback.sh before-rollback-$stamp"
