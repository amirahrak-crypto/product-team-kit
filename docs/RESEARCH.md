# What the v2 agents are built on

The v2 rewrite (2026-12-14) is based on research into three things: how Claude
Code subagents, skills and plugins work today; how strong product, design,
engineering and QA people actually work and hand off; and how AI agents fail in
multi-agent setups. The main findings, and what each changed in the kit:

## Claude Code
- Subagents start with a fresh context and see only the task message, CLAUDE.md
  and their own prompt, and return only a summary. → Agents pass **file paths**
  (the plan, the spec), never retellings.
  <https://code.claude.com/docs/en/sub-agents>
- Subagents cannot ask the user questions; only the main conversation can. →
  The step-by-step setup guide is a **skill** (`connect`) that runs in the main
  conversation, fed by Bobby's script.
- "Each subagent needs an objective, an output format, guidance on the tools and
  sources to use, and clear task boundaries." → Every agent has a fixed output
  shape and a "never" list. <https://www.anthropic.com/engineering/multi-agent-research-system>
- Descriptions decide delegation and should single out one agent. → Each
  description now says when to use it and when not.

## How the roles work at their best
- PM: frame the problem first; the four risks (value, usability, feasibility,
  viability); a fixed appetite with variable scope, no-gos and rabbit holes. →
  Tony's PLAN. <https://svpg.com/product-risk-taxonomies> · <https://basecamp.com/shapeup>
- Design: every screen in five states (ideal, empty, loading, partial, error),
  real copy, the reason for each decision. → May's spec.
- Engineering: read before writing, small steps, a test that fails if the change
  is reverted, "deliver code you have proven to work". → Christopher.
  <https://simonwillison.net/2025/Dec/18/code-proven-to-work>
- QA: testing is not checking; risk-based testing; oracles; boundary and
  interruption heuristics; a strict bug format. → Mike.
  <https://www.satisfice.com/download/heuristic-test-strategy-model>
- UX review: Nielsen's ten heuristics; 44 pt touch targets; 4.5 : 1 contrast;
  right-to-left checks; real-content stress. → Adriana.
  <https://www.nngroup.com/articles/ten-usability-heuristics/>
- Integrations: least-privilege auth, secrets out of code and chat, test mode
  first, idempotency, retries only on transient errors, signed webhooks. → Bobby.
  <https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html>
  · <https://docs.stripe.com/api/idempotent_requests>
- Guiding a non-technical person: one step per message, say what they'll see,
  plain words first, progressive disclosure, never blame, screenshots only on
  request because they go stale. → the `connect` skill.
  <https://www.nngroup.com/articles/wizards/> · <https://diataxis.fr/tutorials-how-to/>

## How AI agents fail, and the counter-measure in the kit
- Builders grading their own work skew positive. → Separate builder and
  checkers; the checkers never see the builder's "it works" or his proof.
  <https://www.anthropic.com/engineering/harness-design-long-running-apps>
- Verifiers do superficial checks, and agents declare victory early. →
  Per-criterion verdicts with evidence; NOT TESTED is never PASS.
  <https://arxiv.org/abs/2503.13657>
- Coding agents edit or hard-code tests to pass. → The builder may not touch
  tests except those the plan lists; Mike diffs every test file.
  <https://arxiv.org/abs/2511.21654>
- Loops burn time. → Two fix rounds, then stop and re-plan with the owner.

## Different owners
Plain language and screenshots for a non-technical founder; criteria and
trade-offs for a product person; diffs, commands and a say on architecture for a
developer; a decision log and named approvers for a team. → *Working with the
owner* in `PRODUCT.md`, read by every agent.

## The 2025–2026 refresh (v2.1)

Checked in December 2026. Fast-moving items are marked; agents are told to
check the current official page before relying on them.

**Product (Tony)**
- Anthropic, "Demystifying evals for AI agents" (Jan 2026): grade outcomes,
  20–50 real cases to start, pass@k versus pass^k, read transcripts.
- "Evals are the new PRD" and the spec-driven practice of GitHub Spec Kit
  (spec, plan, tasks, explicit open questions).
- Nielsen Norman Group on synthetic users and AI-made research: hypotheses, not
  evidence.

**Design (May)**
- NN/g AI design guidance: value first, chat is not the default, mix prompts
  with controls, say what the AI can see, design for agents as users.
- Shape of AI pattern library ("governors": the human stays in the loop).
- W3C Design Tokens Community Group format, 2025.10 stable version.
- View Transitions reached Baseline (October 2025). Scroll-driven animations:
  check support before use.
- Android 16 (edge to edge enforced, predictive back, large screens ignore
  orientation lock); Apple iOS 26 Liquid Glass and Reduce Transparency.
- Figma MCP server and Code Connect.

**User view (Adriana)**
- WCAG 2.2 remains the legal and practical bar; WCAG 3 and APCA are drafts.
- European Accessibility Act, applying since 28 June 2025.
- axe-core with Playwright (`@axe-core/playwright`), Lighthouse 13, INP as the
  responsiveness measure (good is 200 ms or less).
- Dark patterns: US FTC click-to-cancel rule vacated July 2025, but ROSCA and
  state laws still apply; EU Digital Fairness Act proposed (in progress).
- Studies of AI heuristic review: useful first pass, many false positives,
  misses cross-screen consistency.

**Builder (Christopher)**
- The "Shai-Hulud" npm worm (September and November 2025) and the package
  managers' answer: minimum release age settings (npm, pnpm, Yarn, Bun, uv,
  pip) and Dependabot cooldown.
- OWASP Top 10:2025, including A03 Software Supply Chain Failures and A10
  Mishandling of Exceptional Conditions.
- Claude structured outputs (JSON schema output, strict tools) and refusal
  and max-tokens handling.
- OpenTelemetry generative-AI semantic conventions (`gen_ai.*`, still in
  development).
- Claude Code best practices: evidence by command output; hard rules in hooks
  and permissions, not in emphasis.

**Verifier (Mike)**
- Playwright 1.56+ test agents (planner, generator, healer), ARIA snapshots,
  `toHaveAccessibleErrorMessage`, `--shuffle`, console and page-error capture,
  virtual authenticators for passkeys.
- OWASP Top 10 for LLM Applications 2025 and OWASP Top 10 for Agentic
  Applications 2026.
- Mutation and property-based testing as checks on AI-written tests.

**Integrations (Bobby)**
- Model Context Protocol specification 2025-11-25 (client ID metadata
  documents, incremental scopes, URL-mode elicitation) and MCP security best
  practices (no token passthrough, tool poisoning, pinning). Later revisions
  are in progress: check client support.
- OAuth 2.1 draft and RFC 9700 (OAuth security best current practice), PKCE.
- Standard Webhooks specification.
- Stripe agentic commerce and shared payment tokens.
- GitHub secret scanning push protection; OIDC short-lived credentials.
- Passkeys (FIDO Alliance).

## Cost control (v2.2)

Checked in December 2026 against the Claude Code docs.
- Subagent model resolution: a per-call `model` alias on the Agent tool wins,
  then the agent's `model` field, then `CLAUDE_CODE_SUBAGENT_MODEL`, then the
  session's model; `CLAUDE_CODE_SUBAGENT_MODEL_FORCE` overrides the agent
  field. A per-call `effort` parameter exists from v2.1.292.
  <https://code.claude.com/docs/en/sub-agents>
- Subagents spend their own tokens against the same limits as the main
  conversation; `/usage` shows plan bars and, on a subscription, the share of
  usage that went to subagents and plugins; on an API key, an estimated cost.
  `--max-budget-usd` caps a headless run. Lower effort and a lighter model for
  simple subagent work are the documented ways to spend less.
  <https://code.claude.com/docs/en/costs>
- → The kit leaves the agents' `model` field empty (so the owner's own model
  choice holds on standard) and passes model and effort per call by level.

## Architecture (v2.3)

- **AI-assisted code drifts toward copies, not structure.** GitClear's 2026
  study of changed lines found duplicated blocks up 81% and moved (refactored)
  code down from 21% in 2022 to under 4% in 2026, with copy/paste and
  error-masking code rising.
  <https://www.gitclear.com/the_ai_code_quality_maintainability_gap>
- **AI amplifies what is already there.** DORA's 2025 report finds AI raises
  throughput and instability together, and names a modular, decoupled
  architecture among the seven capabilities that let teams benefit.
  <https://dora.dev/dora-report-2025/>
- **Decisions written down, briefly.** MADR is the common lightweight ADR
  format: context, options, decision, consequences.
  <https://adr.github.io/madr/>
- **One deployable, clear modules, enforced boundaries.** A modular monolith
  first; boundaries checked by a tool rather than by memory
  (dependency-cruiser for JS/TS, import-linter for Python, ArchUnit or
  Spring Modulith for the JVM), as fitness functions in CI.
  <https://github.com/sverweij/dependency-cruiser> ·
  <https://import-linter.readthedocs.io/> · <https://www.archunit.org/>
- **Data changes that can be undone:** expand, migrate, then contract.
  <https://martinfowler.com/bliki/ParallelChange.html>
- **Security by design:** STRIDE as a short set of questions per new boundary.
  <https://learn.microsoft.com/en-us/azure/security/develop/threat-modeling-tool-threats>
- **A map people read:** C4's context and container levels, drawn in mermaid
  so it lives in the repo. <https://c4model.com/>
- → Carmela designs before the build only where structure is at stake, reviews
  after it from the changed files, keeps `docs/architecture/` short, and
  proposes a boundary gate instead of installing one.

## Packaging and distribution (v2.4)

What the market expects from a skill or plugin that strangers install, and
what the kit does about each.

- **Agent Skills is an open standard** (agentskills.io, published by Anthropic,
  adopted by Claude, OpenAI Codex, VS Code and GitHub Copilot). A skill is a
  folder with `SKILL.md`: `name` (lowercase, hyphens, matches the folder, max
  64), `description` (max 1024, what it does and when to use it), optional
  `license`, `compatibility`, `metadata`. Bodies stay short (under 500 lines),
  detail goes to `references/` one level deep, loaded only when needed
  (progressive disclosure). The kit: every skill passes, checked by
  `tools/check-skills.py`; the solo-mode detail sits in
  `skills/ship/references/`.
  https://agentskills.io/specification
- **Anthropic's authoring guidance:** third-person descriptions that name the
  trigger, consistent terms, one default rather than many options, no
  time-sensitive facts, and evaluations written before the skill is trusted,
  tested on more than one model.
  https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices
- **Claude Code plugins and marketplaces:** a marketplace is a git repository
  with `.claude-plugin/marketplace.json`; users install in one step with
  `--marketplace owner/repo`; the version lives in one place (`plugin.json`);
  outside marketplaces don't auto-update unless the user turns it on;
  `claude plugin validate --strict` is the check for CI; `--scope project`
  shares a plugin through `.claude/settings.json`.
  https://code.claude.com/docs/en/plugin-marketplaces ·
  https://code.claude.com/docs/en/plugins-reference
- **Plugin evals:** `claude plugin eval` runs each case with and without the
  plugin; a `tool_used: Skill` grader shows whether a description triggers on
  real phrasing. https://code.claude.com/docs/en/plugin-evals
- **Where plugins run:** skills load in Claude chat, Cowork and Claude Code;
  agents and hooks are ignored in chat; a top-level `bin/` stops the plugin
  installing in chat and Cowork (the kit has none). Hence solo mode.
  https://claude.com/docs/plugins/platform-support
- **Other apps:** Codex reads `.agents/skills/` from the working folder up to
  the repository root and `~/.agents/skills/`; VS Code reads `.github/skills/`,
  `.claude/skills/` and `.agents/skills/`. Copying the plugin's folders into
  `.agents/` keeps the skills' relative paths working.
  https://code.visualstudio.com/docs/agents/reference/agent-skills-reference
- **AGENTS.md** is the open file most coding agents read for project rules
  (now under the Linux Foundation's Agentic AI Foundation), so kickoff adds the
  team's pointer there when a project has one. https://agents.md

## Security and privacy (v2.5)

What a careful reviewer checks today, and where it sits in Mike's file. The
owner decided this is Mike's job, not a new agent's
([ADR 0007](decisions/0007-security-in-mike.md)).

- **OWASP Top 10:2025.** Broken access control stays first (server-side
  request forgery is now part of it); software supply chain failures and
  mishandling of exceptional conditions are new. Mike's eight areas cover all
  ten; errors that fail open are area 5. https://owasp.org/Top10/2025/
- **OWASP API Security Top 10 (2023).** The first risk is reading another
  user's object by changing its id (BOLA). Hence area 1: every change touching
  users' data is tried with two accounts, by id, list, search, export, link
  and file. https://owasp.org/API-Security/
- **OWASP ASVS 5.0 (2025).** Three levels of verification; the kit's light,
  standard and thorough reviews follow the same idea of depth by risk, and AI
  is left to a separate standard, as ASVS does.
  https://owasp.org/www-project-application-security-verification-standard/
- **OWASP Top 10 for Agentic Applications (December 2025).** Goal hijack
  through injected text, tool misuse, too much agency. Area 6: send the model
  only the fields it needs, retrieve per user, and give it the least power
  that works. https://genai.owasp.org/
- **Exposed databases in AI-built apps.** UpGuard's scan (September 2026)
  found 16,326 Supabase databases with readable tables, 55.8% holding personal
  data; tables created through the API don't switch row-level rules on by
  default. Area 1 checks the rule on every table and tries the public key
  without signing in.
- **Invented package names ("slopsquatting").** A Cloud Security Alliance
  note (May 2026) reports that models invent package names in about a fifth
  of open-model answers and one in twenty commercial ones, and repeat many of
  them, so attackers register them. Area 7: every new dependency must exist,
  be the real one (not a look-alike), and have a history; installs wait for
  the owner.
- **Supply-chain worms.** GitHub's guidance after the Shai-Hulud attacks
  (December 2025): multi-factor sign-in, short-lived tokens, trusted
  publishing, pinned CI dependencies. Area 7 checks the lockfile and pinned CI
  steps.
- **Leaked secrets.** Rotate first, then clean the history: a key that was
  ever pushed is exposed even after it is deleted. Area 3 searches the files
  and the history, masks what it finds in the command itself, and sends
  rotation to Bobby's steps.
- **Data minimisation.** Keep what is adequate, relevant and limited, and
  review it. Area 2 and the register's "personal data we keep" table, with
  deletion of one person's data as a medium risk when missing.
  https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/data-protection-principles/a-guide-to-the-data-protection-principles/data-minimisation/

**Tested before release.** Mike reviewed a small notes app with twelve
planted problems (one user reading another's notes by id, a list that trusted
a user id from the address, a live key in the history, a committed `.env`,
readable and logged passwords, the whole user record sent to the AI, script
injection, internal errors shown, an old library, a look-alike package and no
sign-in limit) plus one harmless look-alike key. He found all twelve, ignored
the decoy, wrote a failing test for each high risk a test can prove and told the owner in plain
Hebrew what to fix first. A second run answered a direct question in Hebrew
from the product's own code. See `examples/v2.5-security-review/`.
