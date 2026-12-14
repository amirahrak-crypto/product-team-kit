# Product Team: an agent team for Claude Code

One founder, five AI agents, and one canonical way of building a product. The team plans, designs, builds, tests and checks your product the way a small, disciplined product team would, and it won't call anything done until it has proved it.

This is a **Claude Code plugin**: a shareable package of agents and skills. Install it once, and anyone on your team gets the same agents, the same process and the same definition of done.

## The team

| Agent | Role | Can edit product code? |
|---|---|---|
| **Tony** | Lead. Classifies each request, writes acceptance criteria, plans the day, and decides DONE at the end. | No |
| **May** | Designer. Designs screens and flows before anything whose look isn't decided gets built. Keeps a design notebook. | No |
| **Christopher** | Builder. The only agent that writes product code. Never declares his own work done. | **Yes** |
| **Mike** | Verifier. Runs the gates, writes tests, and tries to prove the change does *not* work. | Tests only |
| **Adriana** | User view. Uses the product at phone size, checks every state, and takes the screenshots the founder approves from. | No |

The main Claude Code session is the **conductor**. It runs the agents in order and passes each one only what it should see. Agents can't call each other, so nobody marks their own homework.

## How a request flows

```
founder's request
   └─ Tony PLAN ── criteria, risk, "does the founder approve first?"
        └─ May DESIGN (only if the look is undecided)
             └─ founder approves (when the plan says so)
                  └─ checkpoint (before large, backend or data work)
                       └─ Christopher BUILD
                            └─ Mike  ‖  Adriana   (independent, in parallel)
                                 └─ up to 2 fix rounds
                                      └─ Tony CLOSE ── DONE or not, plus a report in the founder's language
```

Mike and Adriana get the founder's words, Tony's criteria and the list of changed files, but **never the builder's "it works"**.

## The rules

1. Whoever wrote it doesn't declare it done.
2. The founder approves *before* work starts on anything sensitive (money, data, the look, anything that can't be undone).
3. Four severity levels. Only a **blocker** stops DONE by itself.
4. When QA finds a blocker, the builder fixes it and everything is re-checked, at most twice. Then it goes back to the founder.
5. DONE means all six: it does what was asked, the gates are green, there's no blocker, there are screenshots and founder approval where something visible changed, what's still open is listed, and nothing outside the task was touched.
6. No agent deploys, publishes or promotes. Work happens in development.
7. Reports are in the founder's language and lead with what the change means for them.
8. Checkpoints before risk, and rollback without fear.

## Commands

| Command | What it does |
|---|---|
| `/product-team:kickoff` | Once per project. Asks up to 3 questions, writes `PRODUCT.md` (your North Star) and the team files under `docs/team/`, points `CLAUDE.md` at them, and takes the first checkpoint. Never overwrites a file. |
| `/product-team:ship <request>` | Runs one request through the whole team, end to end. |
| `/product-team:daily [goal]` | Today's iteration: Tony proposes up to 3 tasks, you approve, each one ships, and the day closes with a checkpoint and a short summary. |
| `/product-team:checkpoint <name>` | Saves the whole project state (including uncommitted and new files) as a git tag, without touching your branch, index or files. |
| `/product-team:rollback [name]` | Lists checkpoints, previews the change, **asks you**, then rolls back as one new commit. It saves the current state first, so a rollback can be undone too. It never rewrites history. |

You can also ask in plain words, such as "have the team add a dark mode", and Claude picks up `ship`.

## Install

From GitHub, once the repository is published:

```
/plugin marketplace add amirahrak-crypto/product-team-kit
/plugin install product-team@product-team-kit
```

From a local copy:

```bash
claude plugin marketplace add ./path/to/this/folder
claude plugin install product-team@product-team-kit
```

Then open your project in Claude Code and run `/product-team:kickoff`.

Requirements: Claude Code, git, and bash (for checkpoints). The plugin assumes nothing about your stack. During kickoff you list your own test and build commands ("gates") in `docs/team/gates.md`, and the team runs those.

## See it work

`examples/demo-walkthrough/` holds a real run on a tiny bill-splitting app. The team shipped a round-up feature, and along the way:
- found three bugs nobody had asked about,
- refused to call the feature DONE without screenshots,
- and showed that a rollback, and the undo of that rollback, both work.

Start with `WALKTHROUGH.md` there, which also lists what that run did *not* prove.

## What's inside

```
.claude-plugin/marketplace.json       marketplace entry
plugins/product-team/
  .claude-plugin/plugin.json
  agents/      tony, may, christopher, mike, adriana
  skills/      kickoff, ship, daily, checkpoint, rollback
  scripts/     checkpoint.sh, rollback.sh
  templates/   PRODUCT, playbook, conventions, gates, decisions, status, report and more
examples/demo-walkthrough/
```

## Where it came from

This process was built and refined over months of building a real product, a mobile community app, with Claude Code. That project's agents, rules and delivery gates were generalised here into something any product can use. Everything project-specific (names, data, environments, paths) was removed.

Planned next: an architect role for larger systems, which the original team approved but hasn't built yet.

## License

MIT
