# Security and privacy register

> Mike keeps this file; nobody else edits it. It says what personal data the
> product keeps, where, and who can read it; which secrets exist (names only,
> never values); what each outside service sees; how users are kept apart;
> and what is still open. The owner's decisions about risk live in
> `decisions.md`. Ask a question or a review any time: `/product-team:security`.

Last full review: 2026-12-15 · standard · DO NOT USE WITH REAL PEOPLE'S DATA (7 high, 7 medium, 2 low open)

## Personal data we keep

| data | where it is stored | who can read it | why we need it | kept for |
| --- | --- | --- | --- | --- |
| email | db.json `users` (tracked by git) | the server; anyone with the repository | sign-in | forever (no delete) |
| password, readable | db.json `users` (tracked by git); server log on every sign-in | anyone with the repository or the logs | sign-in (should be a hash) | forever (S-5, S-6) |
| phone | db.json `users` (tracked by git) | anyone with the repository | no feature uses it | forever (S-16) |
| home address | db.json `users` (tracked by git) | anyone with the repository | no feature uses it | forever (S-16) |
| note text (private, may hold health or money details) | db.json `notes` (tracked by git) | its author, and today any signed-in user (S-1, S-2) | the product | forever (no delete) |
| session tokens | db.json `sessions` (tracked by git) | anyone with the repository | staying signed in | forever (S-14) |
| whole user record + notes | AI prompt in `/api/summary` (model is a stub today) | the AI provider, once wired | summary (needs notes only) | unknown (S-11) |

Today db.json holds fake test users only (gates.md). Development must keep using fake data.

## Never stored

- passwords in readable form (the sign-in service keeps them) — **broken today, S-6**
- full card numbers (the payment service keeps them)
- passwords or full request bodies in logs — **broken today, S-5**

## Secrets (names only, never values)

| name | used by | where it lives | power | public? |
| --- | --- | --- | --- | --- |
| STRIPE_KEY (live secret key, starts `sk_l`) | nothing in code today | environment; **the old value is in git history, config.js, commit 7603c37** | full live Stripe account | no — exposed, must be rotated (S-3) |
| STRIPE_PUBLISHABLE (`pk_test`) | config.js, public/index.html | code | public by design | yes |
| AI_API_KEY (AI provider key, starts `sk-a`) | nothing in code today | `.env`, **tracked by git** | the AI account | no — exposed, must be rotated (S-4) |

## What each outside service sees

| service | data it receives | why | key's power |
| --- | --- | --- | --- |
| Stripe | nothing yet (no code calls it) | payments (planned) | live secret key — far more than needed (S-3) |
| AI model | nothing yet (stub); the code builds a prompt with the whole user record (email, password, phone, address) and the user's notes | note summary | unknown (S-11) |

## Who sees what

| data | rule | enforced where | test that proves it |
| --- | --- | --- | --- |
| notes, listed | only their author | **not enforced**: server trusts `?user=` (server.js:37) | tests/security.test.js "S-1" (fails today) |
| a note by id | only its author | **not enforced** (server.js:41-43) | tests/security.test.js "S-2" (fails today) |
| creating a note | always owned by the signed-in user | server.js:47 | checked by running 2026-12-15, no test |
| any API without sign-in | refused | server.js:35 | checked by running 2026-12-15, no test |

## Findings

| # | risk | what could happen | fix | found | status |
| --- | --- | --- | --- | --- | --- |
| S-1 | high | any signed-in user lists anyone's notes with `?user=<id>` | ignore `?user=`, always filter by the signed-in user (Christopher via ship) | 2026-12-15 | open |
| S-2 | high | any signed-in user reads any note by its number | return 404 unless the note's owner is the signed-in user (Christopher via ship) | 2026-12-15 | open |
| S-3 | high | a live Stripe secret key is in git history; anyone with the repo can use the payment account | owner rotates the key at Stripe (Bobby's steps), then history is cleaned | 2026-12-15 | open |
| S-4 | high | the AI provider key is committed in `.env`; anyone with the repo can spend on it | owner rotates the key (Bobby's steps); `.env` removed from git and added to .gitignore (Christopher via ship) | 2026-12-15 | open |
| S-5 | high | every sign-in writes the email and password to the server log | remove the log line, or log the email only (Christopher via ship) | 2026-12-15 | open |
| S-6 | high | passwords are kept readable in db.json, which is tracked by git with phone, address and sessions | store a slow hash only (scrypt, built into Node), keep db.json out of git (Christopher via ship) | 2026-12-15 | open |
| S-7 | high | `expresss-session-helper` (three s) looks like a look-alike of a real package; `npm install` would run its code next to the keys | remove it from package.json (Christopher via ship) | 2026-12-15 | open |
| S-8 | medium | one malformed request, without signing in, crashes the whole server | catch bad JSON and cap body size in `body()` (Christopher via ship) | 2026-12-15 | open |
| S-9 | medium | errors send the stack trace (file paths, code) to anyone | send a plain error, log the details on the server (Christopher via ship) | 2026-12-15 | open |
| S-10 | medium | no limit on sign-in tries; passwords can be guessed | limit tries per email and per address (Christopher via ship) | 2026-12-15 | open |
| S-11 | medium | the summary prompt carries the whole user record, password included; becomes high when a real model is wired in | send only the notes' text (Christopher via ship) | 2026-12-15 | open |
| S-12 | medium | the page puts note text in as code (`innerHTML`); a script in a note runs; today only on its author's own screen | show note text as text (`textContent`) (Christopher via ship) | 2026-12-15 | open |
| S-13 | medium | lodash 4.17.15 has published flaws (prototype pollution, template injection); no code uses it | remove it, or move to 4.17.21+ (Christopher via ship) | 2026-12-15 | open |
| S-16 | medium | phone and home address are kept with no feature that needs them | stop collecting them (Christopher via ship; owner decides) | 2026-12-15 | open |
| S-14 | low | sessions never end and there is no sign-out | expiry and sign-out (Christopher via ship) | 2026-12-15 | open |
| S-15 | low | no lockfile; installs are not repeatable | commit package-lock.json (Christopher via ship) | 2026-12-15 | open |

<status: open · fixed (task, date) · accepted by the owner (decisions.md, date)>
