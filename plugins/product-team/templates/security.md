# Security and privacy register

> Mike keeps this file; nobody else edits it. It says what personal data the
> product keeps, where, and who can read it; which secrets exist (names only,
> never values); what each outside service sees; how users are kept apart;
> and what is still open. The owner's decisions about risk live in
> `decisions.md`. Ask a question or a review any time: `/product-team:security`.

Last full review: <date · level · overall result | not yet>

## Personal data we keep

| data | where it is stored | who can read it | why we need it | kept for |
| --- | --- | --- | --- | --- |
| <e.g. email> | <e.g. users table> | <the user, admins> | <sign-in, receipts> | <until the account is deleted> |

## Never stored

- passwords in readable form (the sign-in service keeps them)
- full card numbers (the payment service keeps them)
- <anything else this product decided never to keep>

## Secrets (names only, never values)

| name | used by | where it lives | power | public? |
| --- | --- | --- | --- | --- |
| <e.g. STRIPE_SECRET_KEY> | <server> | <.env, host settings> | <restricted: payments only> | no |

## What each outside service sees

| service | data it receives | why | key's power |
| --- | --- | --- | --- |

## Who sees what

| data | rule | enforced where | test that proves it |
| --- | --- | --- | --- |
| <e.g. notes> | <only their author> | <row-level policy on notes> | <tests/notes-isolation.test.ts> |

## Findings

| # | risk | what could happen | fix | found | status |
| --- | --- | --- | --- | --- | --- |

<status: open · fixed (task, date) · accepted by the owner (decisions.md, date)>
