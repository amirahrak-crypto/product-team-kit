# Save my usual split (people, tip %) and keep it on any phone with a login · design · 2026-12-14

> Written by Carmela before any code exists. Christopher builds to it; Carmela
> reviews against it. Plan: docs/plans/2026-12-14-remember-split-settings.md

**Scope of this note.** Part A (remember on this phone) is designed in full and
can be built from this note. Part B (sign in, keep it on any phone) is a
**frame only**: the plan runs Bobby first, and there is no sign-in integration
spec yet under `docs/integrations/`, nor the owner's yes to Part B. The frame
fixes the boundaries and the data so Bobby picks a service that fits them;
Carmela is called again after Bobby's spec, before Christopher starts Part B.

## Shape
One new module, `usual.js`, is the only code that reads and writes the person's
usual (People and Tip %) on this phone; the page asks it for the usual once on
open, fills the two boxes, then renders exactly as today, and hands it the
current values when "Save as my usual" is tapped. `split.js` stays pure
arithmetic and is untouched. Part B later adds one more module, `account.js`,
the only code that talks to the hosted sign-in service; the page decides which
usual wins (the account's), and both modules reuse `usual.js`'s validation.

## Where it goes
- **The usual on this phone** → `usual.js` (new, ES module, no dependencies),
  used only through:
  - `loadUsual(storage?)` → `{ people, tipPct } | null`. Never throws. `null`
    for: nothing saved, storage missing or refusing, unreadable or invalid data.
    `tipPct` is a number, or `null` meaning "the Tip box was empty".
  - `saveUsual(usual, storage?)` → `{ ok: true } | { ok: false, reason: 'invalid' | 'storage' }`.
    Never throws. Validates before writing; on `invalid` or `storage` the
    earlier usual is left exactly as it was.
  - `checkUsual(people, tipPct)` → `{ people, tipPct } | null`: the one
    validator, used on save, on load, and (Part B) on what the account returns.
  - `storage` defaults to `globalThis.localStorage`, read **inside a try**
    (Safari private mode and blocked storage throw on access, not only on
    write; Node 25+ defines its own `localStorage`). Tests pass their own stand-in.
- **The page** (`index.html`'s module script) keeps reading inputs and
  rendering. It gains: fill People/Tip from `loadUsual()` **before** the first
  `render()`; the Save button and its status line. The Bill total and the
  round-up box are never touched by the usual.
- **Words on screen** ("Saved: 6 people · 15% tip", "Fix the red message first,
  then save", "Couldn't save on this phone") live in the page, not in
  `usual.js`; May owns the final copy.
- **Part B, the sign-in service** → only through `account.js` (new). Nothing
  else imports the service's code or knows its address. Public functions, to be
  finalised after Bobby: `startSignIn(email)`, `finishSignIn()` (on return from
  the emailed link), `currentAccount()`, `loadAccountUsual()`,
  `saveAccountUsual(usual)`, `signOut()`, `deleteAccount()`. Every one returns a
  result object (`{ ok, reason }`), never throws into the page, so the bill
  always splits (AC-9).
- **Part B, loading the service's code:** the page loads `account.js` with a
  dynamic `import()` only when the person is signed in or taps Sign in, never
  at the top of the page. If it fails to load (offline, service down), the page
  works as Part A. Prefer the service's plain web API through `fetch` (no
  dependency at all); if a library is unavoidable, a pinned copy committed under
  `vendor/` with its version and licence, never a live link to someone else's
  server that changes under us.
- **AI model calls:** none in this task.

## Boundaries
- `split.js` imports nothing and is imported by the page and by `usual.js`
  (for its rules, see below). It never learns that storage or accounts exist.
- `usual.js` may import `split.js`; it must not touch the DOM or know about
  accounts.
- `account.js` may import `usual.js` (`checkUsual`); it must not touch the DOM,
  and must not read or write phone storage itself, except what the service's
  own library keeps for the signed-in session.
- The page may call `usual.js` and `account.js` only through the functions
  above; neither module calls the page.
- **No copied rules.** `checkUsual` decides validity by calling
  `split(1, people, tipPct ?? 0)` inside a try (same errors as typed input,
  never a second copy of them) **plus** `Number.isFinite` on both numbers
  (the arithmetic alone lets `1e400` through as Infinity; known gap).
- **Save asks the card, not a second check.** Save is refused (AC-5) whenever
  the card currently shows an error, including a bad Bill total that is not
  saved. Do it by having render and Save read the inputs through the **same**
  page function (today's `readTip()` and `parseInt` People), and Save refusing
  when that same `split()`/`roundUpShares()` call throws, not by re-implementing
  what an error is.
- Values read from storage are numbers after `checkUsual`, written into the
  boxes as `String(n)`, and every status line is written with `textContent`,
  never `innerHTML` (stored text must never become page markup).

## Data
- **Stored (Part A), on the phone only:** one `localStorage` entry.
  - key: `tip-split:usual`
  - value: JSON `{"v":1,"people":6,"tipPct":15}`; an empty Tip box is
    `"tipPct":null`. Nothing else: no bill, no round-up, no time, no name.
  - owner: the person, on their own phone; it never leaves the phone.
  - record: `decisions/0001-the-usual-stored-on-the-phone.md`.
- **Reading rules (so the format can change safely):**
  - read only `people` and `tipPct`; ignore any other field;
  - accept any `v` ≥ 1 whose `people`/`tipPct` pass `checkUsual`; anything else
    (not JSON, `v` missing, wrong types, `"abc"`, `-3`, `2.5` people) → `null`,
    and the page opens at the starting values. A bad entry is **not deleted** on
    read; the next successful Save overwrites it.
- **How it changes later:** add a field with `v` bumped, old readers ignore
  it; new readers still accept v1. Renaming or removing `people`/`tipPct`, or
  the key, needs the four steps: write both → read new, fall back to old →
  stop writing old → stop reading old, one release apart. Rollback of Part A
  itself: remove the button and the load; the stored entry is simply ignored.
- **Part B adds (frame):** one record per account at the service:
  `{ account id (the service's own user id), people, tip_pct (nullable), updated_at }`.
  The account id is the only link to the person; the email stays inside the
  service's own user table, not copied into ours. The service's column rules
  enforce `people` whole and ≥ 1 and `tip_pct` ≥ 0 or empty. On the phone, a
  usual that came from (or was saved to) the account is written as v2 with
  `"from":"account"`; Sign out removes the phone entry only when it says
  `"from":"account"` (AC-11), so a v1 reader (Part A rolled back) still reads
  it. Deleting the account deletes its record (cascade) and the phone entry.
  Record: `decisions/0002-sign-in-through-one-hosted-service.md`.
- **Never lost:** a refused or failed Save never touches the earlier entry
  (write only after validation, one `setItem` of the whole value); a failed
  account load never overwrites the phone's usual (AC-9). Checked by Mike with
  the three stand-in storages the plan names (keeps, throws, holds garbage).

## Security by design (new surface only)
- **Part A** has no new surface beyond the phone's own storage, which the
  person controls: the stored value is treated as untrusted input (validated,
  numbers only, `textContent`), so a hand-edited or corrupted entry can show
  the starting values at worst, never markup, NaN or an error card.
- **Part B:**
  - Pretending to be someone else: sign-in only by the service's emailed
    one-time link; we hold no passwords and no tokens of our own; the link's
    expiry and single use are the service's (Bobby confirms the settings).
  - Changing or seeing what is not theirs: enforced **at the service**, by a
    per-account rule on the usual's table (read/write only where the record's
    account id equals the signed-in account). Never only by filtering in the
    page: the page's key is public by design for this kind of service, so
    anyone can call the service directly. Mike's AC-12 check tries exactly
    that with a second test account.
  - Secrets: only the service's public page key may be in the page; any
    admin/service key never appears in the page, the repo or `.env.example`
    values (the plan: keys only in `.env`, test mode only).
  - Flooding: rely on the service's own limits on sign-in emails per address
    and per hour, and on one small record per account; Bobby states the limits.
  - Denying it: not relevant (no money, no shared data).
  - Personal data: the email address only, at the service; never logged by the
    page, never in a URL we build, deletable by the person (AC-11).

## When it grows
- **Part A:** nothing grows with users: each phone holds about 40 bytes. What
  breaks first is the product, not the load: the day someone asks for more
  than one usual, or for more settings, the format changes (add-field path
  above). Moving the app to a different web address (domain) **starts every
  phone with no usual**: phone storage belongs to the address. Pick the real
  address once.
- **Part B:** first limit is the service's free tier and, before that, its
  built-in sign-in email sender, which on many services is limited to a few
  emails an hour and meant for testing only (not checked here; Bobby confirms
  for the chosen service). That is reached at the first real launch with more
  than a handful of sign-ins per hour, and the fix is connecting a proper
  email-sending service. Data size is never the limit at 2–10 people per table.

## What it costs to run
- **Part A:** 0. No service, no hosting change, nothing per user.
- **Part B:** not known until Bobby picks the service and checks its current
  price. At this product's expected use it should fit a free tier; the owner is
  told the real figure, and any fee after the free tier, before Part B is built.

## Seeing it in production
- There is no server and no logging today, and Part A adds none: a failure is
  seen by the person as the plain on-screen line, never silently.
- Part B: the service's own dashboard (sign-ins, errors). The page logs nothing
  containing the email address, the link or any token; `console` messages, if
  any, name the failing step only.

## Hard to undo (each has a record)
- The usual's key and stored format on people's phones →
  docs/architecture/decisions/0001-the-usual-stored-on-the-phone.md
- Sign-in through one hosted service, per-account rules enforced by it, the
  account's record shape (Part B only, if the owner approves it) →
  docs/architecture/decisions/0002-sign-in-through-one-hosted-service.md

## Rejected
- **Save the last values typed, automatically:** a one-off dinner would
  overwrite the usual; the plan chose an explicit Save.
- **Put the storage code in `split.js`:** it would stop being pure arithmetic
  that can be proved.
- **Keep the storage code inline in `index.html`:** cannot be tested with the
  three stand-in storages except through the stand-in page; one small module is
  cheaper to prove.
- **IndexedDB or cookies:** IndexedDB is far more machinery for two numbers;
  cookies are sent to a server we do not have.
- **Our own server and accounts:** a no-go in the plan; hosting, passwords and
  security we would have to run forever.
- **Loading the sign-in library at the top of the page from a public CDN:**
  the page would depend on someone else's server to open at all, and on a file
  that can change without us.

## Notes for Tony and Mike (outside the structure, found while reading)
- **The test harness breaks on any new module.** `page.test.mjs` and
  `empty-tip.test.mjs` copy the page script to a temporary folder and rewrite
  only `'./split.js'` to a full address. The moment the page imports
  `./usual.js`, both fail with "module not found". Mike must widen that rewrite
  to every `./*.js` import **before or with** Christopher's change. This is a
  change to the test harness, not to any expectation; it conflicts with the
  plan's literal "every existing test stays green, unchanged", so Tony should
  say it is allowed. Debt item added.
- **AC-3's "and adds up" cannot pass with today's arithmetic:** 186.40, 6
  people, 15 % gives 35.73 each and Total 214.36, but 6 × 35.73 = 214.38. This
  is the known "default screen does not add up" bug, not this task's; AC-3
  needs either that fix first or its wording narrowed.
- `parseInt` turns People "2.5" into 2 silently (Adriana's finding). Save uses
  the same reader, so it would save 2; consistent with the card, but worth
  knowing when the "2.5" bug is fixed.
