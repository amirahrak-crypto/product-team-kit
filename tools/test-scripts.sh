#!/usr/bin/env bash
# Tests for the checkpoint and rollback scripts, in a throwaway git repository.
# Runs on bash 3.2 (macOS's /bin/bash) and later; CI runs it on Linux and macOS.
# usage: bash tools/test-scripts.sh
set -euo pipefail

S="$(cd "$(dirname "${BASH_SOURCE[0]}")/../plugins/product-team/scripts" && pwd)"
T="$(mktemp -d)"; trap 'rm -rf "$T"' EXIT
cd "$T"
pass=0
ok()   { pass=$((pass+1)); echo "ok   $1"; }
fail() { echo "FAIL $1" >&2; exit 1; }
same() { [ "$(cat "$1")" = "$2" ] || fail "$3: $1 is '$(cat "$1")', expected '$2'"; }

git init -q
git config user.name tester; git config user.email tester@localhost
mkdir -p src docs/team docs/reports
echo v1 > src/app.txt; echo "team v1" > docs/team/status.md
git add -A; git commit -qm init

# checkpoint on a clean tree writes nothing
"$BASH" "$S/checkpoint.sh" first "clean start" >/dev/null
[ -z "$(git status --porcelain)" ] || fail "checkpoint left the tree dirty"
git rev-parse -q --verify refs/tags/checkpoint/first >/dev/null || fail "no tag"
ok "checkpoint on a clean tree tags it and writes nothing"

# checkpoint keeps uncommitted work, without touching branch or index
echo v2 > src/app.txt; echo new > src/extra.txt
head_before="$(git rev-parse HEAD)"
"$BASH" "$S/checkpoint.sh" dirty >/dev/null
[ "$(git rev-parse HEAD)" = "$head_before" ] || fail "checkpoint moved the branch"
[ "$(git show checkpoint/dirty:src/app.txt)" = v2 ] || fail "uncommitted change not in the snapshot"
[ "$(git show checkpoint/dirty:src/extra.txt)" = new ] || fail "new file not in the snapshot"
[ -z "$(git diff --cached --name-only)" ] || fail "checkpoint changed the index"
ok "checkpoint captures uncommitted and new files, branch and index untouched"

# bad and duplicate names are refused
for n in "bad..name" "x.lock" "sp ace"; do
  if "$BASH" "$S/checkpoint.sh" "$n" 2>/dev/null; then fail "accepted '$n'"; fi
done
if "$BASH" "$S/checkpoint.sh" first 2>/dev/null; then fail "accepted a duplicate"; fi
ok "bad and duplicate names are refused"

# list and preview
"$BASH" "$S/rollback.sh" --list | grep -q first || fail "--list misses 'first'"
out="$("$BASH" "$S/rollback.sh" --preview first)"
echo "$out" | grep -q "src/app.txt" || fail "preview misses the product file"
echo "$out" | grep -q "docs/team/status.md" && fail "preview lists the team's memory"
ok "list and preview show the product's files only"

# rollback of uncommitted work: product restored, memory kept, undo saved
echo "team v2" > docs/team/status.md; echo "report" > docs/reports/r1.md
"$BASH" "$S/rollback.sh" first >/dev/null
same src/app.txt v1 "rollback"
[ ! -e src/extra.txt ] || fail "a file that didn't exist at the checkpoint is still there"
same docs/team/status.md "team v2" "team memory"
[ -e docs/reports/r1.md ] || fail "a report was removed"
git rev-parse -q --verify "$(git tag -l 'checkpoint/before-rollback-*' | head -1)" >/dev/null || fail "no before-rollback checkpoint"
ok "rollback restores the product, keeps the team's memory, saves an undo point"

# rollback of a committed change makes one commit, and can be undone
git add -A; git commit -qm "memory"
echo v3 > src/app.txt; git commit -qam v3
n_before="$(git rev-list --count HEAD)"
out="$("$BASH" "$S/rollback.sh" first)"
same src/app.txt v1 "committed rollback"
[ "$(git rev-list --count HEAD)" -eq $((n_before+1)) ] || fail "rollback didn't make exactly one commit"
undo="$(echo "$out" | sed -n "s/.*Undo with: rollback.sh //p" | head -1)"
"$BASH" "$S/rollback.sh" "$undo" >/dev/null
same src/app.txt v3 "undo"
ok "rollback of a committed change is one commit, and undoing it works"

# unknown checkpoint and detached HEAD are refused
if "$BASH" "$S/rollback.sh" nosuch 2>/dev/null; then fail "accepted an unknown checkpoint"; fi
git checkout -q --detach
set +e; "$BASH" "$S/rollback.sh" first >/dev/null 2>&1; code=$?; set -e
[ "$code" -eq 5 ] || fail "detached HEAD gave exit $code, expected 5"
ok "unknown checkpoint and detached HEAD are refused"

echo "all $pass script tests passed on bash $BASH_VERSION"
