# Changelog

## 2.0.0 · 2026-12-14

Every agent rewritten from research (see `docs/RESEARCH.md`).

- **New agent, Bobby: integrations.** Reads a service's current docs, picks the
  simplest safe path, writes the build spec and a plain-words, one-step-at-a-time
  script for whatever the owner must do by hand.
- **New skill, `/product-team:connect`.** Walks the owner through those steps at
  their pace, never asks for a secret in the chat, pictures only on request.
- **New skill, `/product-team:check`.** The independent check for code a
  developer wrote themselves.
- **Works for different owners.** `PRODUCT.md` now has *Working with the owner*:
  solo non-technical founder, product person, developer or team. Every agent
  adapts its language, depth and questions to it. "Founder" became "owner".
- **Lanes:** direct, quick, standard, full. Process depth follows risk.
- **Tony:** problem framing, the four risks, an appetite with no-gos, numbered
  Given/When/Then criteria including error and empty paths, Definition of Ready,
  at most three questions with recommended answers.
- **May:** every state including partial, real copy, flow with exits and undo,
  accessibility numbers, a spec file Christopher builds from.
- **Christopher:** reads the code first, small steps, tests that fail if the
  change is reverted, proof, deviations and decisions, never edits tests except
  those the plan licenses.
- **Mike:** oracles, attack heuristics, test-file diffs, mutation checks,
  integration lens, a full bug format, PASS / FAIL / INCOMPLETE.
- **Adriana:** five states, ten heuristics, measurable checks, real-content
  stress, right-to-left, PASS / FAIL / INCOMPLETE.
- **Handoffs by file:** a plan template with criterion IDs; the conductor passes
  paths, never retellings, and withholds the builder's claims from the checkers.
- **One-shot by default:** the owner is asked at most twice per task.
- `examples/v2-smoke-test/`: the upgraded agents on a real task.

## 1.0.0

First release: five agents, five skills, checkpoints and rollback.
