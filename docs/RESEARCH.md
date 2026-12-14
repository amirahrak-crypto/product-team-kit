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
