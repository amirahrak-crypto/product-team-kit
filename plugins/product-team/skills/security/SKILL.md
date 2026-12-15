---
name: security
description: "Has the team's security and privacy expert (Mike) check the whole product, or one part of it: whether users can reach each other's data, where personal data is kept and who can read it, leaked keys, what outside services and AI models receive, and risky dependencies; or answers the owner's security or privacy question about this product in plain words, with one clear fix. Use when the owner asks whether the product or their users' data is safe, wants a security check before launch or after a change, or asks a security question (\"is my users' data safe\", \"do a security review\", \"can users see each other's data\", \"האם המידע של המשתמשים חשוף\", \"תעשה בדיקת אבטחה\")."
argument-hint: "[review [part of the product] | your question]"
license: MIT
compatibility: Best in Claude Code or Cowork, where the team's agents run separately; elsewhere one assistant plays the role (solo mode). Needs the project's files.
---

# Security and privacy, on demand

What the owner said: **$ARGUMENTS**

Mike checks; nobody changes code here. Fixes go through `product-team:ship`,
so they are planned, built and checked like any other change.

Can't call the agents (no subagent tool, or "not found")? Play Mike from his
file, `../../agents/mike.md` from this skill's folder, following
`../ship/references/solo-mode.md`. The check is then not independent of
whoever wrote the code in this session: say so in the answer.

## 0 · The level

As in `product-team:ship`: take the level from `PRODUCT.md` (standard if it
says nothing), or the one the owner named for this check. Pass Mike the
level's model and effort, and a first line `LEVEL: <level>`.

## 1 · Review or question?

- **Review:** nothing said, or words like *review*, *check*, *audit*, *before
  launch*, *בדיקה*. Anything after them is the focus ("review payments").
- **Question:** anything else ("can other users see my notes?").

When unsure, treat it as a question: an answer is cheaper, and Mike offers a
review when the question needs one.

## 2 · Before a review, in two lines

Tell the owner, in their language: what Mike will look at (who can see what,
where personal data is kept, keys, what outside services and AI receive,
dependencies) and that he works on the copy on this computer, changes no code,
touches nothing live and never asks for a password or key. On thorough, add
that it uses about two to three times a standard review. Then start; this is
not a question.

**The live product** is checked only if the owner asks for it **and** says yes
in words to "Mike will sign in to the live product with test accounts you
created, and only read". Test accounts' passwords go in `.env.test` (ignored by
git), never in the chat. Without that yes, live means NOT TESTED.

## 3 · Call Mike

Call `product-team:mike` with:
- `MODE: SECURITY REVIEW`, the focus verbatim (or "the whole product"), and
  today's date; or `MODE: SECURITY QUESTION` and the question verbatim;
- how to run the product and where tests live, from `docs/team/gates.md`;
- the live yes, if there is one.

Then run `git diff --stat`. Mike may change only test files,
`docs/team/security.md`, `docs/team/known-gaps.md` and `docs/team/gates.md`.
Any other file he changed is reverted.

## 4 · Tell the owner

**A question:** his ANSWER, in their language, and his NEXT offer as a
question if there is one.

**A review:** his FOR THE OWNER block, then one question that leads to the
fix:
- **High risks:** "Shall I have the team fix S-1 now?" A yes starts
  `product-team:ship` with the request "Fix security finding S-1 from the
  review of <date>: <its title and fix line>" and the finding's test. Related
  high findings may go in one task; unrelated ones are separate tasks.
- **A leaked key:** the first step is the owner's: replace the key at the
  provider. Offer `product-team:connect <service>` for the steps, one at a
  time. Removing it from the code comes after, through ship.
- **Accepting a risk instead:** only when the owner says, in their own words,
  that they accept that risk. Record it in `docs/team/decisions.md`: the date,
  the finding's number and title, the owner's words, and when to look at it
  again (default: before launch, or in three months). Never suggest accepting
  a high risk; say what could happen and let them choose.
- **Medium and low:** list them as later tasks; nothing starts unasked.

Add one line to `docs/team/status.md` under today's date: "security review
(<level>): <overall>, <n> high, <n> medium".

## Rules

- No attack on anything real, no change to anything live, no load test.
- Never ask for, show or repeat a password, key or token.
- No scanner is installed without the owner's yes; Mike uses what's there.
- The register (`docs/team/security.md`) is Mike's; the owner's decisions are
  in `decisions.md`.
