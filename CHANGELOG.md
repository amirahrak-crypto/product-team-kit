# Changelog

## 2.3.0 · 2026-12-14

**A seventh agent: Carmela, the architect.**

- **Carmela DESIGN** runs after Tony's plan (and after Bobby, before May)
  when a task adds a new area, changes stored data, adds an outside service,
  touches identity, permissions or money, or is a refactor or large. She writes
  a short design note: where the code goes, the boundaries between parts, how
  stored data changes safely (expand, then contract, with a way back),
  security by design, when it stops scaling, what it costs to run, and the
  options she turned down. Decisions that are hard to undo get an ADR.
- **Carmela REVIEW** runs beside Mike and Adriana, from the changed files only,
  never the builder's account: the note was followed, boundaries held, no copied
  code, data changes are safe, nothing unasked was added, errors fail closed.
- **New files in a project:** `docs/architecture/overview.md` (a one-page map),
  `rules.md` (which part may use which), `debt.md` (shortcuts taken and when to
  pay them back) and `decisions/` (ADRs). Templates in `templates/architecture/`.
- **Gate 9, structure rules:** a boundary check (dependency-cruiser,
  import-linter or ArchUnit) that Carmela proposes; installing it is the
  owner's call.
- **Levels:** on light she designs only what is hard to undo; on standard she
  designs when the plan calls for it and reviews what she designed; on thorough
  she designs and reviews every standard or full task. Identity, permissions,
  money and users' data get at least standard.
- **Owner types:** for a non-technical owner she picks managed, boring
  technology and explains in one line; a developer gets two options and chooses.
- `/product-team:check` can ask Carmela for a structure review against
  `rules.md`. Tony's DAY plan picks up debt whose time has come.

## 2.2.0 · 2026-12-14

**You control how much the team works, and so what it costs you.**

- **Three levels:** light, standard (the default) and thorough. Kickoff asks
  once, in plain words, and `/product-team:level` shows or changes it at any
  time; a single task can use another level ("do this one thoroughly").
- **What a level changes:** the model and effort the conductor passes on each
  agent call (sonnet and medium on light, the session's own on standard, opus
  and high on thorough), May's number of directions, how deep Mike and
  Adriana go, the fix rounds, and the size of an AI eval set.
- **What no level removes:** the tests, the builder's safety rules, the
  independent check, the owner's approvals, and at least standard checking on
  identity, permissions, money and users' data.
- **An estimate before, an account after:** Tony's plan carries a COST line
  (agent runs and a size S, M or L); the owner sees it up front for big or
  risky work; the report has a *Work used* row and points to `/usage` for the
  exact figure. Nobody invents a price.
- On light, a second fix round waits for the owner's yes.

## 2.1.0 · 2026-12-14

Each agent refreshed with what its craft gained in 2025–2026 (sources in
`docs/RESEARCH.md`). The integrations agent is now called **Bobby**.

- **Tony:** AI features get an eval set with a pass bar, must-always rules
  checked on every run, and an AI block (pinned model, speed on the slow end,
  cost ceiling, fallback ladder, what it may see and do). Prototype first when
  value or usability is the real risk; AI-made research counts as a hypothesis.
- **May:** designing AI (value before chat, AI states, the user stays in
  charge, honest labels, screens other agents can use), W3C design tokens in
  OKLCH, reduced-motion versions and view transitions, Android 16 and iOS 26
  notes, Figma when it is connected.
- **Christopher:** fail closed, untrusted input, dependency checks and a
  one-week delay against supply-chain worms, committed lockfiles, structured
  output and refusal handling when calling a model, `gen_ai` tracing.
- **Mike:** console errors, role-based and ARIA-snapshot checks, repeated and
  shuffled runs, planted bugs, never accepting a self-repaired test that
  loosens an assertion, and an AI lens: evals, prompt injection, too much
  power, model output as input, cost and fallback (OWASP LLM 2025 and Agentic
  2026).
- **Adriana:** WCAG 2.2 AA as the bar, axe-core scans with an honest limit,
  keyboard and system settings, responsiveness under 200 ms, the European
  Accessibility Act, tricks against the user as blockers, AI screens, AI
  review as a first pass only.
- **Bobby:** vetting and pinning connectors, OAuth 2.1 defaults, passkeys,
  restricted and short-lived keys, push protection, Standard Webhooks, card
  data never near the product or its AI, agent payment tokens.
- **Plan template:** an *If AI is part of it* section. **Gates:** accessibility
  scan, clean install, AI evals. **Playbook:** rules 13 and 14.

## 2.0.0 · 2026-12-14

Every agent rewritten from research (see `docs/RESEARCH.md`).

- **New agent: integrations** (first called Dana, now Bobby). Reads a service's current docs, picks the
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
