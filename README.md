# Product Team: an agent team for Claude Code

Your vision, a team's expertise. Seven AI agents and one written way of building a
product: the team plans, designs, connects outside services, builds, tests and
looks at your product the way a small, disciplined product team would, and it
won't call anything done until it has proved it.

It works for whoever owns the product: a **solo founder who doesn't code**, a
**product person**, a **developer**, or a **small team**. You tell it once how
you like to work, and every agent adapts its language, what it shows you and
how often it asks.

This is a **Claude Code plugin**. Install it once, and everyone on your team
gets the same agents, the same process and the same definition of done.

## The team

| Agent | Role | Edits product code? |
|---|---|---|
| **Tony** | Lead. Frames the problem, sets how much it's worth, writes numbered acceptance criteria before any code exists, decides DONE, writes your report. | No |
| **May** | Designer. Explores 2–3 real directions, then specifies every state of every screen with real copy. | No |
| **Bobby** | Integrations. Reads the outside service's current docs, picks the simplest safe way to connect it, and writes the steps only you can do, in plain words, one at a time. | No |
| **Carmela** | Architect. Before the build she decides where new code lives, how parts stay apart, how stored data changes safely, and writes down decisions that are hard to undo. After it she checks the structure held. | No (writes `docs/architecture/` only) |
| **Christopher** | Builder. The only one who writes product code. Never declares his own work done. | **Yes** |
| **Mike** | Verifier. Tests against the criteria and tries to break it, with evidence for every verdict. | Tests only |
| **Adriana** | User view. Uses the product at phone size, checks every state, takes the screenshots you approve from. | No |

The main Claude Code session is the **conductor**: it runs the agents in order
and hands each one only what it should see. Mike and Adriana get your words and
Tony's criteria, but **never** the builder's "it works". Carmela reviews the
structure the same way, from the changed files only.

## How a request flows

```
your request
 └─ Tony PLAN ── problem · lane · criteria AC-1… · do you approve first?
     ├─ Bobby INTEGRATE  (only if an outside service is involved)
     ├─ Carmela DESIGN   (new area, stored data, outside service, sign-in, money, refactor)
     └─ May DESIGN      (only if the look is undecided) → you choose
          └─ one message to you: questions, approval, direction
               └─ /product-team:connect ── your hand steps, one at a time
                    └─ checkpoint (before risky work)
                         └─ Christopher BUILD
                              └─ Mike ‖ Adriana ‖ Carmela REVIEW (independent, in parallel)
                                   └─ up to 2 fix rounds
                                        └─ Tony CLOSE ── DONE or not, and a report in your language
```

**Depth follows risk.** A question gets an answer, not a process. A copy fix
runs a quick lane. Anything touching money, sign-in or users' data runs the full
lane with a checkpoint first.

**You're asked at most twice per task:** once up front, everything batched with
a recommended answer, and once to approve what you can see.

## The rules

1. Whoever wrote it doesn't declare it done.
2. Evidence, not claims: no evidence means "not tested", never "pass".
3. Nobody moves the goalposts: the builder can't weaken a test to pass.
4. You approve *before* work on anything sensitive, and approve what you can see before it's done.
5. Four severity levels; only a **blocker** stops DONE by itself.
6. Two failed fix rounds, then stop and explain.
7. DONE means all six: what was asked · gates green on the verifier's run · no blocker · screenshots and your approval for anything visible · what's open is listed · nothing outside the task was touched.
8. No agent deploys, publishes or pushes.
9. Secrets never go through chat, code or logs. Test mode before live.
10. You're guided, never overloaded: your hand steps come one at a time, at your pace, pictures only if you ask.
11. You control how much the team works, and so what it uses of your plan or money: light, standard or thorough. The plan carries an estimate before the work, the report says what was used, and `/usage` in Claude Code has the exact figure.

## Commands

| Command | What it does |
|---|---|
| `/product-team:kickoff` | Once per project. Learns the product and how you like to work, asks everything in one message, writes `PRODUCT.md` and the team files, takes a first checkpoint. Never overwrites a file. |
| `/product-team:ship <request>` | One request through the whole team, end to end. |
| `/product-team:daily [goal]` | Today's iteration: up to 3 tasks, one approval, a checkpoint at each end. |
| `/product-team:connect <service>` | Step-by-step, gentle help connecting an outside service. |
| `/product-team:level [light\|standard\|thorough]` | Shows or changes how much the team works: which model and effort each agent gets, how many design directions, how deep the checks go. Nothing that keeps you safe is cut at any level. |
| `/product-team:check <what it's for>` | For developers: the team checks code you wrote yourself. |
| `/product-team:checkpoint <name>` | Saves the whole project state as a git tag, without touching your branch or files. |
| `/product-team:rollback [name]` | Preview, ask you, then roll back as one new commit. The rollback itself can be undone. |

You can also ask in plain words, such as "have the team add a dark mode".

## Install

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
Requirements: Claude Code, git, and bash (for checkpoints). The plugin assumes
nothing about your stack: you list your own test and build commands during
kickoff.

## See it work

- `examples/demo-walkthrough/`: the v1 team ships a round-up feature on a tiny
  bill-splitting app, refuses to call it done without screenshots, and proves
  rollback works.
- `examples/v2-smoke-test/`: the v2 agents fix a bug on the same app. The
  verifier planted five wrong fixes and caught all five; the lead still said NOT
  DONE because nobody had seen it on a phone. Bobby designs an email feature that
  needs no account, no key and no cost.

## What's inside

```
.claude-plugin/marketplace.json
plugins/product-team/
  agents/      tony, may, bobby, carmela, christopher, mike, adriana
  skills/      kickoff, ship, daily, connect, level, check, checkpoint, rollback
  scripts/     checkpoint.sh, rollback.sh
  templates/   PRODUCT, playbook, plan, gates, report and more
docs/RESEARCH.md   what each agent is built on, with sources
examples/
```

## Where it came from

Built and refined over months of building a real product, a mobile community
app, with Claude Code, then generalised for any product. Version 2 rewrote every
agent from research into how the best product people, designers, engineers and
testers work, and how AI agents fail. See `docs/RESEARCH.md` and `CHANGELOG.md`.

## License

MIT
