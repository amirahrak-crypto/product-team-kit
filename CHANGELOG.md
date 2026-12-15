# Changelog

## 2.5.0 · 2026-12-15

**Mike is now the team's security and privacy expert.**

- **Each user sees only their own.** On every task that touches sign-in,
  permissions, money, users' data, files, an outside service, AI or a new
  dependency, Mike runs a security and privacy pass and always tries the
  change with two test accounts: by id, list, search, export, link and file.
  On Supabase or Firebase he checks the rule on every table and tries the
  public key without signing in.
- **Eight areas, from current research:** who sees what; what is kept and what
  never is; secrets; what each outside service sees; injection and errors; AI
  (least data, least power); dependencies (real, not look-alike, pinned); logs,
  backups and storage. Built on OWASP Top 10:2025, the API Top 10, ASVS 5.0,
  the Top 10 for Agentic Applications, and 2025–2026 studies of exposed
  databases and invented package names (`docs/RESEARCH.md`).
- **Plain risk words.** Every finding is high, medium or low, with what could
  happen and one fix. A high risk blocks DONE unless it is fixed, or the owner
  accepts it in their own words, recorded in `docs/team/decisions.md`. The
  team never suggests accepting; a leaked key must be rotated either way.
- **`/product-team:security`.** A full review of the product (light, standard
  or thorough), or a direct answer to a question like "can my users see each
  other's data?", read-only, from the product's own code, in the owner's
  language. A review ends with SAFE TO USE, FIX FIRST, or DO NOT USE WITH REAL
  PEOPLE'S DATA, and offers to have the team fix the first finding.
- **A security register,** `docs/team/security.md`, kept by Mike: personal data
  and where it lives, what is never stored, secrets by name only, what each
  outside service sees, who sees what and where it is enforced, and every
  finding with its status.
- **Nothing real is attacked.** The live product only with the owner's yes in
  words, read-only, with test accounts. Mike never asks to see a password or
  key, masks any he finds in the search command itself, and installs no
  scanner without the owner's yes.
- **One job each.** Carmela designs who sees what and where it is enforced,
  Bobby decides keys and what leaves the product, Christopher builds it, Mike
  proves it. Tony writes an "other user" criterion for every feature with
  users' data. New playbook rule 16 and gate rows for secrets, dependencies and
  who sees what. Why not an eighth agent: ADR 0007.
- **Tested before release:** a review of a notes app with twelve planted
  problems found all twelve and ignored a harmless decoy key; a Hebrew
  question was answered from the code. Both runs and what they changed are in
  `examples/v2.5-security-review/`. Two new evals check that security
  questions reach the right skill.

## 2.4.1 · 2026-12-15

**A clearer first run in an empty folder.**

- `start` now checks the cases in a fixed order (no project folder, empty
  folder, no git, not set up, set up), defines what counts as an empty folder,
  and ends every case with one question that fits it. In an empty folder it
  asks whether the product is somewhere else or whether to start a new one.
- `kickoff` handles a brand-new product with no files yet: it says so, asks
  its questions and records the gates as "none yet".
- The plugin's README links to the troubleshooting guide on GitHub, so the
  link works in an installed copy too.

## 2.4.0 · 2026-12-15

**Easy to install, start and use anywhere, to the market's standards.**

- **A first-run guide, `/product-team:start`.** Looks at where the owner is
  (is the team set up, can its agents run, is there git) and gives one next
  step in the owner's language. It also fires on plain words such as "how do I
  start" or "איך מתחילים".
- **Skills to the Agent Skills standard.** Every description now says, in the
  third person, what the skill does and when to use it, with the phrases owners
  really use in English and Hebrew. Each skill has `license` and, where it
  matters, `compatibility`. `kickoff`, `check` and `daily` can now start from
  plain words; `rollback` still runs only when typed.
- **Solo mode.** Where the team's agents can't run (Claude chat, Codex, VS Code
  and Copilot), `ship`, `check` and `daily` play each role in turn from the
  agents' own files, keep the separations that still work (criteria before
  code, checks from a fresh read and fresh runs), and say in the report that
  the checks weren't independent.
- **Works outside Claude Code.** Paths fall back to the skill's own folder when
  `${CLAUDE_PLUGIN_ROOT}` isn't set. Kickoff also adds the team's pointer to
  `AGENTS.md` when a project has one. The README explains installing in Claude
  chat and Cowork (marketplace or zip upload) and in apps that read
  `.agents/skills/`.
- **Install, update and remove in one place:** one-step install, update,
  automatic updates, removal, team-wide install with `--scope project`, and
  `TROUBLESHOOTING.md` in English and Hebrew.
- **Manifest:** homepage, repository, documentation and support links, an
  icon, and the version kept in `plugin.json` only (the marketplace entry no
  longer repeats it, as the docs advise).
- **Quality checks:** `evals/` with six cases (skills fire on real phrasing in
  both languages, first-run and connect answers stay short and gentle, nothing
  fires on an unrelated question), `tools/check-skills.py` for the Agent Skills
  rules, and a GitHub workflow running both validators.

**Built to a higher standard, inside and out.**

- **A rollback keeps the team's memory.** Plans, reports, `docs/team/` and the
  architecture decisions stay as they are, so the team remembers why it went
  back. Rollback also refuses a detached HEAD and explains every outcome.
- **Checkpoints write no file.** The tags are the record, so saving a
  checkpoint no longer leaves the project changed. Names are checked the way
  git checks them, and the scripts are written for macOS's bash 3.2.
- **Clearer words.** The process lane once called "standard" is now
  **normal**, so it is never confused with the standard level. The playbook
  defines *sensitive areas* and the INCOMPLETE verdict, and carries a version
  line; `ship` says once when a project's copy is older.
- **Every handoff has a reader.** Each field an agent writes now has a named
  step that uses it: Bobby's data notes reach the owner, Carmela's notes reach
  Tony, Christopher and Mike, disputed findings go to Tony at close, and
  Adriana reviews May's mockups on the full lane. After every check the
  conductor compares `git diff` with the builder's list and reverts anything a
  checker touched.
- **The project gets its own templates** (`docs/team/templates/`), so the
  agents work the same when the plugin's folder can't be reached.
- **Documentation for people who build on it:** `docs/ARCHITECTURE.md` (layers,
  ownership, the task flow, independence, extending the kit), six decision
  records in `docs/decisions/`, `CONTRIBUTING.md`, a "what to use when" guide in
  the README, and an examples index with a full solo-mode run.
- **More checks in CI:** `tools/check-consistency.py` (agent and skill names,
  counts, versions and links agree everywhere), shellcheck, and
  `tools/test-scripts.sh`, which tests checkpoint and rollback on Linux and on
  macOS.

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
