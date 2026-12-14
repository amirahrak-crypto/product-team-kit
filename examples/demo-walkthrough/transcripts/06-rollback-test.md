# Step 6: checkpoint and rollback, tested on a copy of the demo

Run on a throwaway copy so the example keeps the team's finished work. Real output below.

```
$ rollback.sh --preview before-round-up
Rolling back to 'before-round-up' would change these files (compared with the project as it is now):
 docs/reports/2026-12-14-round-up-shares.md |  69 ---------------
 docs/team/checkpoints.md                   |   1 -
 docs/team/known-gaps.md                    |  14 ----
 docs/team/user-view.md                     |  61 +-------------
 index.html                                 |  19 +----
 page.test.mjs                              | 129 -----------------------------
 round-up.test.mjs                          | 124 ---------------------------
 split.js                                   |  30 -------
 8 files changed, 2 insertions(+), 445 deletions(-)

$ rollback.sh before-round-up
saved checkpoint 'before-rollback-20261214-173132' → 5a868d13c7 (24 files, included uncommitted changes)
rolled back to 'before-round-up' in commit e417874. Undo with: rollback.sh before-rollback-20261214-173132

$ git status --short (after rollback)
$ grep -c roundUpShares split.js
0
$ npm test
# tests 2
# pass 2
# fail 0

$ rollback.sh before-rollback-20261214-173132   (undo the rollback)
saved checkpoint 'before-rollback-20261214-173134' → d3a9391384 (21 files, clean)
rolled back to 'before-rollback-20261214-173132' in commit 76b81a3. Undo with: rollback.sh before-rollback-20261214-173134
$ grep -c roundUpShares split.js
1
$ npm test
# tests 18
# pass 17
# fail 0
# todo 1
```
