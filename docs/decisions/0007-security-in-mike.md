# 0007 · Security and privacy live in Mike, not in an eighth agent

- Status: accepted (v2.5)

## Context

Owners build products for their own users: a clinic's patients, a club's
members, a shop's customers. The worst thing that can happen to such a
product is that one user sees another's data, a key leaks, or private data
goes somewhere nobody agreed to. These are common in AI-built products: a
2026 scan found over sixteen thousand Supabase databases with readable
tables, mostly because row-level rules were never switched on, and AI tools
invent package names that attackers then register.

The owner first asked for an eighth agent, a security expert, and then
decided: "I think these are simply things Mike needs to learn."

## Decision

- Mike, the verifier, becomes the team's security and privacy expert. He
  already works from evidence, never writes product code and checks every
  task independently, which is exactly what a security check needs.
- On every task that touches sign-in, permissions, money, users' data, files,
  an outside service, AI or a new dependency, he runs a security and privacy
  pass over eight areas, and always tries the change with two test accounts.
- `/product-team:security` asks him for a full review of the product, or a
  direct answer to the owner's question, read-only.
- Findings carry one of three risk words (high, medium, low), what could
  happen in plain words, and one fix. A high risk blocks DONE unless it is
  fixed or the owner accepts it in their own words, recorded in
  `docs/team/decisions.md`. The conductor never suggests accepting.
- He keeps `docs/team/security.md`: what personal data is kept, what is never
  stored, which secrets exist (names only), what each outside service sees,
  who sees what and where it is enforced, and every finding.
- He attacks nothing real: the live product only with the owner's yes in
  words, read-only, with test accounts. He never asks to see a password or
  key and masks any he finds in the command itself.
- The work is split so nobody overlaps: Carmela designs the isolation rule
  and where it is enforced, Bobby decides keys and what leaves the product,
  Christopher builds, Mike proves.

## Consequences

- No new handoff, no new cost on tasks that touch nothing sensitive, and the
  check stays independent of the builder.
- Mike's file grows (about 450 lines). The eight areas and the review are in
  their own sections so a VERIFY run reads only what it needs.
- The kit finds what a careful reviewer would find in code and configuration.
  It is not a penetration test, and the review says what it did not check.

## Alternatives considered

- **An eighth agent for security.** A second checker of the same change would
  repeat Mike's setup (accounts, data, gates), add a handoff to every task,
  and split one question ("does it hold up?") between two reports.
- **Leave security to Carmela.** She designs before the build; a design that
  says "per-user rules" proves nothing until someone tries to break it.
- **Run an outside scanner.** Useful, but it would be an install on the
  owner's machine, needs their yes, and misses the most common failure: a
  rule that exists on the screen but not on the server.
