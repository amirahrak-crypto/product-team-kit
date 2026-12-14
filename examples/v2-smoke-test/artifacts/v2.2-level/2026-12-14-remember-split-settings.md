# Save my usual split (people, tip %) and keep it on any phone with a login · 2026-12-14

> Written by Tony before any code exists. Mike and Adriana check against THIS
> file, not against anything the builder says later. Christopher may not edit it.

The owner's words, verbatim: "Let people save their favourite split settings
(number of people, tip %) so next time they open the app it's already filled in.
Also add a login so they keep them on any phone."

**Class:** large
**Lane:** full
**Runs:** bobby first, then may, then christopher, mike, adriana
**Needs the owner's approval first:** yes: the login is identity, and PRODUCT.md lists identity as approve-before-work.
**Checkpoint first:** yes (full lane, and users' data is stored)
**Level and cost:** light · about 11 agent runs · size L · driven by the login: Bobby (outside sign-in service), May (new sign-in flow), Mike and Adriana at standard depth because it touches identity and users' data, and the one fix round light allows. Part A alone ("remember on this phone") is about 5 runs, size M, and fits light.

The task has two parts, built in this order so Part A can be shown on its own:
- **Part A · remember on this phone:** a "Save as my usual" action; the next open fills People and Tip % from it.
- **Part B · sign in and keep it on any phone:** an optional sign-in that stores the usual with the person's account and loads it on another phone.

Recommended to the owner (question 1): build Part A now as its own task, and
decide Part B after Bobby's owner steps and price. If the owner says yes, this
plan is cut to Part A: AC-1 to AC-6, lane standard, no Bobby, no checkpoint
needed, no approval needed.

## The problem
The person holding the phone at the end of a dinner usually splits with the same
crowd and the same tip. Today the page always opens at 4 people and 12 %, so
they retype both every time, tired, with friends waiting. That costs a few
seconds and a chance of a wrong number. The real need is "it already knows how
I usually split". A login answers a narrower need: the same person on a second
phone, or after changing phones.

## Appetite
- **Part A:** half a day of team work.
- **Part B:** about two to three days of team work, plus the owner's hand steps
  (an account at the sign-in service, and a short privacy note). It only works
  across real phones once the owner puts Tip Split at a real web address; the
  team never publishes.

**Cut first if it runs long:** "Forget my usual" (saving again overwrites it
anyway) · the "Loaded your usual" line after sign-in · remembering which tip
box was empty vs 0.
**No-gos:**
- No login wall: splitting a bill never needs an account.
- We never build or store passwords ourselves.
- We do not save the bill amount, split history, friends' names or anything but
  People and Tip %.
- Round-up is not saved: the owner decided it starts **off** (round-up task,
  2026-12-14).
- One usual per person, not a list of favourites.
- No publishing, hosting or live accounts: development and the service's test
  mode only.
**Rabbit holes:**
- Building our own accounts → use a hosted sign-in service Bobby picks, with an
  emailed sign-in link (no password).
- Merging a phone's usual with the account's → the account's usual wins on sign-in, and the screen says so.
- Offline saves that sync later → no queue: offline, Save stores on this phone
  and says it could not reach the account.
- A server of our own → none; Bobby picks a service the page can talk to
  directly, keeping "no build step" where he can, and says what it costs if not.

## Risks
- **value:** Part A low. **Part B is the real one:** the person splitting is
  nearly always the same person on the same phone, and few will sign in at a
  dinner table. Learning first would be a "Keep it on all my phones" button that
  only counts taps, once the app has real users.
- **usability:** low for A. B: opening an email link mid-dinner is clumsy; May
  designs it so it is done once, at home.
- **feasibility:** A low. B: there is no server and conventions say no
  dependencies; cross-phone sync cannot be proved without the app at a real
  address, so in development it is proved with two separate browsers.
- **viability:** B stores an email address = personal data: a privacy note, a
  way to delete it, the service's terms and any fee (Bobby finds it). Part A
  stores nothing personal, only two numbers on the phone itself.

## Acceptance criteria
Part A · remember on this phone
- **AC-1** (first use) Given a phone that has never saved a usual, when the
  person opens Tip Split, then the boxes show today's starting values (186.40,
  4, 12, round-up off) and the card is exactly as today.
- **AC-2** Given People is 6 and Tip % is 15, when they tap "Save as my usual",
  then a line next to it says "Saved: 6 people · 15% tip" and the result card
  does not change.
- **AC-3** Given they saved 6 and 15, when they close the page and open it again
  on the same phone (and after a plain reload), then People shows 6, Tip % shows
  15, Bill total shows the starting 186.40, round-up is off, and the card shows
  the split for those values and adds up.
- **AC-4** Given a usual of 6 and 15, when they change People to 3 for tonight
  and do not tap Save, then the next open still shows 6 and 15.
- **AC-5** (error path) Given the card shows a red error (for example People 0,
  or unreadable text in Tip %), when they tap "Save as my usual", then nothing
  is saved, the earlier usual stays, and a plain line says "Fix the red message
  first, then save".
- **AC-6** (storage refused or damaged) Given the phone refuses to store
  (private browsing, storage full or blocked) or what was stored is unreadable,
  when they open the page or tap Save, then the page opens with the starting
  values and works normally, never shows NaN or an empty card, and Save says
  "Couldn't save on this phone" instead of claiming success.

Part B · sign in and keep it on any phone
- **AC-7** Given they saved a usual on phone A while signed in, when they sign in
  with the same account on phone B (a fresh browser), then phone B shows that
  People and Tip %, and a line says "Loaded your usual: 6 people · 15% tip".
- **AC-8** Given they never sign in, then every Part A criterion behaves the same,
  and nothing on the screen blocks splitting a bill until they sign in.
- **AC-9** (error path) Given the sign-in link is wrong, expired or already used,
  or the connection or the service is down, when they try to sign in, load or
  save, then a plain line says what happened and what to do next, the bill can
  still be split, and this phone's usual is kept.
- **AC-10** (conflict) Given phone B already has its own usual and the account
  holds a different one, when they sign in on B, then the account's usual
  replaces B's and the "Loaded your usual" line says which numbers it loaded.
- **AC-11** Given they are signed in, when they tap "Sign out", then the next open
  on that phone does not load the account's usual. When they tap "Delete my
  account and saved settings" and confirm, then signing in again with that email
  finds no usual, and the screen confirms the deletion.
- **AC-12** (privacy) Given two accounts, when either signs in, then it sees only
  its own usual; and the service holds only the email address, People and Tip %
  for that account, nothing else (checked in the service's test-mode data).

**How the uncheckable ones get checked** (known gaps: no browser here; the
stand-in page in `page.test.mjs` has no real storage and no reload):
- AC-3, AC-6: Mike adds a stand-in storage to the page test (one that keeps
  values, one that throws, one holding garbage) to prove the logic; the real
  reopen on a phone is the owner's phone check, and Adriana's when a browser
  exists. Until then these are NOT TESTED on a real phone, and the report says so.
- AC-7, AC-10, AC-11, AC-12: Mike runs Bobby's test plan against the service's
  test project with two separate browser profiles standing in for two phones.
  Real phones need the app at a real address, which is the owner's step.

## Must not change
- With no usual saved and nobody signed in, the screen and every number are
  exactly as today (every existing test stays green, unchanged).
- Round-up starts off on every open (the owner's decision).
- All arithmetic stays in `split.js`; the existing errors and the "empty tip box
  means no tip" behaviour stay as they are.
- The bill can be split without an account, without a connection, and without
  storage.

## Tests whose expectation this task changes
- none. The stand-in page has no storage, so the page must still open at the
  starting values there, as `page.test.mjs` and `empty-tip.test.mjs` expect.

## Assumptions
- "Favourite" means one usual, saved on purpose with a button, not the last
  values typed (a one-off dinner must not overwrite it). Question 2 asks.
- The bill amount is not a setting and is not saved; it opens at the example
  186.40 as today.
- An empty Tip % box saves as "no tip" and comes back empty.
- Sign-in by an emailed one-time link, no password. Question 3 asks; Bobby
  confirms the service supports it and what the owner must set up.
- Mike and Adriana run at standard depth and model for this task (identity and
  users' data), whatever the level: that adds every state at 375 and 320 for
  Adriana and Mike's full attack list, including sign-in abuse.
- On light, one fix round; a second waits for the owner's yes.
- `docs/team/areas/` does not exist yet; no area file was read.

## For Christopher
Build Part A first and stop for checks before Part B if the owner splits the
task. Storage access must be guarded: the stand-in DOM in `page.test.mjs` has no
storage, and a private-browsing phone may throw on write. Keep reading and
validating the saved values outside `split.js`'s arithmetic, and validate them
like typed input (a stored "abc" or -3 must never reach the card). Part B:
follow Bobby's integration spec and May's spec exactly; keys only in `.env`,
test mode only.

**Areas touched:** none yet (one screen: `index.html`; a new storage/sign-in module; `split.js` untouched)
**Gates that apply:** 1 syntax, 2 unit tests, 3 end-to-end (missing: the owner's phone check stands in), 4 screenshots (needs a browser)

## Option the owner did not ask for
**Part A only, and no login for now.** It covers the common case (same person,
same phone) for about 5 agent runs, size M, with no accounts, no personal data,
no outside service and no fee. The login could follow later, ideally after a
"Keep it on all my phones" button shows that people would actually use it.
