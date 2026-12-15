#!/usr/bin/env bash
# Save a named checkpoint of the project as it is right now: committed work,
# uncommitted changes and new files (minus .gitignore'd ones), WITHOUT touching
# the branch, the index or the working tree. The snapshot is a commit object
# reachable from the tag checkpoint/<name>, so it survives until the tag is
# deleted, and rolling back to it is always possible.
#
# The tags are the only record of checkpoints; list them with
# `rollback.sh --list`. Nothing in the project is written.
#
# usage: checkpoint.sh <name> [note]
# Works with bash 3.2 (macOS) and later.
set -euo pipefail

name="${1:-}"
note="${2:-}"
if [ -z "$name" ]; then echo "usage: checkpoint.sh <name> [note]" >&2; exit 2; fi
case "$name" in *[!A-Za-z0-9._-]*) echo "checkpoint name may use letters, digits, . _ - only" >&2; exit 2;; esac

git rev-parse --is-inside-work-tree >/dev/null 2>&1 || { echo "not a git repository: checkpoints need git (git init)" >&2; exit 3; }
root="$(git rev-parse --show-toplevel)"; cd "$root"

tag="checkpoint/$name"
git check-ref-format "refs/tags/$tag" || { echo "'$name' can't be used as a checkpoint name (no '..', no ending in '.lock' or '.')" >&2; exit 2; }
if git rev-parse -q --verify "refs/tags/$tag" >/dev/null; then
  echo "a checkpoint named '$name' already exists: pick another name" >&2; exit 4
fi

# Use the owner's git identity; fall back to a neutral one only if none is set.
# ${a[@]+"${a[@]}"} keeps empty arrays safe under `set -u` on bash < 4.4.
ident=()
git config user.name >/dev/null || ident+=(-c user.name=product-team)
git config user.email >/dev/null || ident+=(-c user.email=product-team@localhost)

dirty="clean"; [ -n "$(git status --porcelain)" ] && dirty="included uncommitted changes"

# Snapshot the working tree through a throwaway index, so the real index and
# whatever the owner has staged stay exactly as they were.
tmp_index="$(mktemp)"; trap 'rm -f "$tmp_index"' EXIT
parent=()
if git rev-parse -q --verify HEAD >/dev/null; then
  GIT_INDEX_FILE="$tmp_index" git read-tree HEAD
  parent=(-p HEAD)
fi
GIT_INDEX_FILE="$tmp_index" git add -A .
tree="$(GIT_INDEX_FILE="$tmp_index" git write-tree)"
msg="checkpoint: $name${note:+ ($note)}"
commit="$(git ${ident[@]+"${ident[@]}"} commit-tree "$tree" ${parent[@]+"${parent[@]}"} -m "$msg")"
git ${ident[@]+"${ident[@]}"} tag -a "$tag" "$commit" -m "$msg"

files="$(git ls-tree -r --name-only "$commit" | wc -l | tr -d ' ')"
echo "saved checkpoint '$name' → ${commit:0:10} ($files files, $dirty)"
