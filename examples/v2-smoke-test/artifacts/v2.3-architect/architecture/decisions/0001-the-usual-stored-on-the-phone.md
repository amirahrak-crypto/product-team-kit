# 0001 · The usual is stored on the phone under one versioned key

- **Status:** accepted
- **Date:** 2026-12-14
- **Decided by:** Carmela, explained to the owner

## Context
"Save as my usual" (plan 2026-12-14-remember-split-settings, Part A) keeps People
and Tip % between visits. The app is a static page with no server, so the only
place to keep them is the phone's browser storage. Once real phones hold the
value, every later version of the app has to read what they hold, so the key
and the shape cannot be casually changed. Storage may refuse (private browsing,
blocked, full), and what is stored may be damaged or hand-edited.

## Options
1. **`localStorage`, key `tip-split:usual`, JSON `{"v":1,"people":n,"tipPct":n|null}`:**
   good, because it is built into every phone browser, synchronous, two numbers
   fit in about 40 bytes, and the `v` field lets the shape grow · bad, because
   it belongs to the web address (a new address starts empty) and private
   browsing can refuse it.
2. **Two plain keys (`people`, `tip`) holding bare strings:** good, because it is
   the shortest code · bad, because there is no version to grow from, a half
   write leaves one new and one old value, and generic names can clash with
   anything else on the same address.
3. **IndexedDB:** good, because it holds large, structured data · bad, because it
   is asynchronous machinery for two numbers, and refuses in the same cases.

## Decision
Option 1. The one reason: a single, versioned value is written whole or not at
all, and can be extended later without losing what phones already hold.

Rules that come with it: only `usual.js` reads or writes the key; readers use
only `people` and `tipPct`, ignore unknown fields and accept any `v` ≥ 1 whose
values pass the same rules as typed input; anything else reads as "no usual"
and the page opens at the starting values; a bad entry is never deleted on
read, only replaced by the next good Save. An empty Tip box is `null`, not 0.

## Consequences
- **Good:** nothing personal stored, nothing leaves the phone, cost 0; Part B
  can add a field (`"from"`) as v2 without breaking a rolled-back v1 reader.
- **Bad, and accepted:** moving the app to a different web address loses every
  phone's usual; a phone in private browsing never remembers (it says so).
- **We will revisit if:** the product needs more than one usual, more settings,
  or a different web address.
