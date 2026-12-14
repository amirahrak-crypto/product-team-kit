# 0002 · Sign-in and the account's usual live at one hosted service, guarded by its own per-account rules

- **Status:** accepted, conditional: it takes effect only if the owner approves Part B; the service itself is named by Bobby
- **Date:** 2026-12-14
- **Decided by:** Carmela, explained to the owner (the no-server, no-password and emailed-link choices are the plan's, 2026-12-14)

## Context
Part B of plan 2026-12-14-remember-split-settings keeps the usual on any phone
after an optional sign-in. The plan rules out our own server, our own
passwords and a login wall, and asks for an emailed sign-in link. A page with
no server can only talk to a service directly, and anything such a page holds
(its key, its code) is public. Whatever service holds the accounts holds the
email addresses; leaving it later means moving every account.

## Options
1. **One hosted sign-in + data service the page calls directly, where each
   account can read and write only its own record by a rule the service
   enforces:** good, because no server for the owner to run, no passwords, and
   access is enforced where the page cannot bypass it · bad, because we are tied
   to that service's prices, limits and terms, and leaving means exporting
   accounts.
2. **A sign-in service plus our own small server for the data:** good, because
   the data is ours · bad, because it adds hosting, a server to keep secure and
   a running cost, for two numbers per person; the plan's no-gos exclude it.
3. **No accounts: copy the usual to another phone with a link or code:** good,
   because no personal data at all · bad, because it is not what the owner asked
   for (offered as the plan's "Part A only" option instead).

## Decision
Option 1, if the owner approves Part B. The one reason: it keeps "no server of
our own" while putting the who-sees-what rule on the service, not in a page
anyone can change.

Rules that come with it: only `account.js` talks to the service; the account's
record is `{ account id, people, tip_pct (nullable), updated_at }`, with the
email only in the service's own user table; per-account read/write rules and
value constraints are set at the service and tested with two test accounts;
deleting the account deletes its record; only the service's public page key is
in the page, any admin key never.

## Consequences
- **Good:** no passwords, no server, data per person is tiny; the bill still
  splits when the service is down, because the page loads `account.js` only
  when needed.
- **Bad, and accepted:** dependence on one company's free tier, limits and
  terms; the email address becomes personal data the owner is responsible for
  (privacy note, deletion); moving to another service later means migrating
  accounts.
- **We will revisit if:** the service's price or limits change, the owner wants
  more than the usual stored per person, or a server of our own appears for
  another reason.
