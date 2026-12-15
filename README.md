# Product Team: an agent team for Claude Code

[עברית](README.he.md)

Your vision, a team's expertise. Seven AI agents and one written way of building a
product: the team plans, designs, connects outside services, builds, tests and
looks at your product the way a small, disciplined product team would, and it
won't call anything done until it has proved it.

It works for whoever owns the product: a **solo founder who doesn't code**, a
**product person**, a **developer**, or a **small team**. You tell it once how
you like to work, and every agent adapts its language, what it shows you and
how often it asks.

It is a **Claude Code plugin** made of standard [Agent Skills](https://agentskills.io),
so it also works in Cowork and Claude chat, and its skills work in other apps
that read Agent Skills. Install it once, and everyone on your team gets the
same agents, the same process and the same definition of done.

## Quick start

In Claude Code:

```
/plugin install product-team --marketplace amirahrak-crypto/product-team-kit
```

Then, in your project, type `/product-team:start`. It looks at where you are
and tells you the one next step (usually `/product-team:kickoff`).

## The team

| Agent | Role | Edits product code? |
|---|---|---|
| **Tony** | Lead. Frames the problem, sets how much it's worth, writes numbered acceptance criteria before any code exists, decides DONE, writes your report. | No |
| **May** | Designer. Explores 2–3 real directions, then specifies every state of every screen with real copy. | No |
| **Bobby** | Integrations. Reads the outside service's current docs, picks the simplest safe way to connect it, and writes the steps only you can do, in plain words, one at a time. | No |
| **Carmela** | Architect. Before the build she decides where new code lives, how parts stay apart, how stored data changes safely, and writes down decisions that are hard to undo. After it she checks the structure held. | No (writes `docs/architecture/` only) |
| **Christopher** | Builder. The only one who writes product code. Never declares his own work done. | **Yes** |
| **Mike** | Verifier, and the team's security and privacy expert. Tests against the criteria and tries to break it, with evidence for every verdict. Checks that each of your users sees only their own data, that no key or private data leaks, and that every outside service and package is the real one. | Tests and the security register only |
| **Adriana** | User view. Uses the product at phone size, checks every state, takes the screenshots you approve from. | No |

The main Claude Code session is the **conductor**: it runs the agents in order
and hands each one only what it should see. Mike and Adriana get your words and
Tony's criteria, but **never** the builder's "it works". Carmela reviews the
structure the same way, from the changed files only.

## How a request flows

```
your request
 └─ Tony PLAN ── problem · lane · criteria AC-1… · do you approve first?
     └─ only where needed, in this order:
        Bobby INTEGRATE (outside service) → Carmela DESIGN (structure, data) → May DESIGN (look) → you choose
          └─ one message to you: questions, approval, direction
               └─ /product-team:connect ── your hand steps, one at a time
                    └─ checkpoint (before risky work)
                         └─ Christopher BUILD
                              └─ Mike ‖ Adriana ‖ Carmela REVIEW (independent, in parallel)
                                   └─ up to 2 fix rounds
                                        └─ Tony CLOSE ── DONE or not, and a report in your language
```

**Depth follows risk.** A question gets an answer, not a process. A copy fix
runs the quick lane. Anything touching sign-in, permissions, money or users'
data runs the full lane with a checkpoint first.

**Effort follows your budget.** Separately from the lane, you pick the level:
light, standard or thorough. The plan carries an estimate, the report says what
was used, and nothing that keeps you safe is cut at any level.

**You're asked at most twice per task:** once up front, everything batched with
a recommended answer, and once to approve what you can see.

## What to use when

| You want to… | Use | Who works |
|---|---|---|
| know where to begin | `/product-team:start` | nobody yet: it looks and tells you the next step |
| set the team up in a project | `/product-team:kickoff` | the conductor, once |
| build, fix or change something | `/product-team:ship <what you want>` | Tony, then whoever the task needs |
| work through today's list | `/product-team:daily [goal]` | Tony plans up to 3 tasks; each goes through ship |
| connect Stripe, Google, email… | `/product-team:connect <service>` | Bobby's steps, walked with you one at a time |
| spend less, or check harder | `/product-team:level [light\|standard\|thorough]` | everyone, at that depth |
| have code you wrote checked | `/product-team:check <what it's for>` | Tony writes criteria, then Mike, Adriana, Carmela |
| know if your users' data is safe, or ask a security question | `/product-team:security [review \| your question]` | Mike, read-only: risks in plain words, one fix each |
| save a point, or go back | `/product-team:checkpoint` · `/product-team:rollback` | git, nothing else |

Kickoff never overwrites a file. A checkpoint is a git tag and leaves your
branch and files alone. A rollback shows you what will change, asks, saves the
current state first, keeps the team's notes, and can itself be undone.

You can also just ask in plain words: "have the team add a dark mode", "how
much is this costing me?", "help me connect Stripe".

## The rules

The playbook ([`templates/playbook.md`](plugins/product-team/templates/playbook.md),
copied into each project as `docs/team/playbook.md`) holds the full rules. The
ones that matter most:

- Whoever wrote it doesn't declare it done.
- Evidence, not claims: no evidence means "not tested", never "pass".
- Nobody moves the goalposts: the builder can't weaken a test to pass.
- You approve *before* work on anything sensitive, and approve what you can see before it's done.
- Two failed fix rounds, then stop and explain.
- No agent deploys, publishes or pushes. Secrets never go through chat, code or logs.
- You're guided, never overloaded: your hand steps come one at a time, at your pace.
- You control how much the team works, and so what it uses of your plan or money.

## Install, update, remove

### Claude Code

| | |
|---|---|
| Install (one step) | `claude plugin install product-team --marketplace amirahrak-crypto/product-team-kit` |
| Or, in two steps | `/plugin marketplace add amirahrak-crypto/product-team-kit` then `/plugin install product-team@product-team-kit` |
| Update | `claude plugin marketplace update product-team-kit`, then `claude plugin update product-team@product-team-kit`, then restart Claude Code |
| Automatic updates | Off by default for outside marketplaces. Turn on in `/plugin` › Marketplaces › product-team-kit |
| Remove | `claude plugin uninstall product-team@product-team-kit` (and `claude plugin marketplace remove product-team-kit`) |
| For your whole team | `claude plugin marketplace add amirahrak-crypto/product-team-kit --scope project`, then install with `--scope project`. This writes `.claude/settings.json`; commit it and teammates are offered the team when they open the project |
| Without a marketplace | `claude --plugin-dir ./plugins/product-team` from a copy of this repository |

Requirements: Claude Code, git, and bash (for checkpoints). The plugin assumes
nothing about your stack: you list your own test and build commands during
kickoff. If `git` asks for an SSH key while adding the marketplace, set
`CLAUDE_CODE_PLUGIN_PREFER_HTTPS=1`.

### Claude chat and Cowork

In Claude, open **Customize › Plugins** and add the marketplace
`amirahrak-crypto/product-team-kit`, or choose **Add › Upload plugin** with a zip
of this repository's `plugins/product-team` folder. A plugin you add to your
account also appears in Claude Code. Cowork runs the agents as in Claude
Code. Claude chat runs skills but not plugin agents, so there the team works in
**solo mode**: one assistant plays each role in turn, criteria are still
written before the code, and the report says the checks weren't independent.

### Other apps that read Agent Skills (Codex, VS Code and GitHub Copilot)

The skills follow the open Agent Skills format. Copy them, with the files they
use, into your project's `.agents/` folder, which Codex and VS Code read:

```bash
git clone https://github.com/amirahrak-crypto/product-team-kit /tmp/product-team-kit
mkdir -p .agents
cp -r /tmp/product-team-kit/plugins/product-team/{skills,agents,templates,scripts} .agents/
```

Then ask for the `start` skill (`$start` in Codex). The team runs in solo mode
there. Kickoff also adds the team's pointer to your `AGENTS.md` when the project
has one, so any agent that reads `AGENTS.md` follows the same playbook.

### Something not working?

See [TROUBLESHOOTING.md](TROUBLESHOOTING.md).

## See it work

Every example is a real run, kept with its files. [examples/](examples/README.md)
lists them; the best place to start:

- **[A feature from request to report](examples/demo-walkthrough/WALKTHROUGH.md):**
  the team adds a round-up switch to a bill-splitting app. Tony finds a
  one-cent bug on the way, Mike and Adriana check independently, and Tony still
  says NOT DONE, because nobody has seen it on a phone yet.
- **[The agents under pressure](examples/v2-smoke-test/README.md):** Mike
  plants five wrong fixes and catches all five; Bobby designs an email feature
  with no account, key or cost; Carmela designs a data change and catches every
  structural problem planted in a build.
- **[A security review](examples/v2.5-security-review/README.md):** Mike
  reviews a small notes app with twelve planted problems, from one user
  reading another's notes to a key left in the history, finds all twelve,
  ignores the harmless look-alike key and tells the owner in plain words what
  to fix first.

## What's inside

```
.claude-plugin/marketplace.json
plugins/product-team/
  agents/      tony, may, bobby, carmela, christopher, mike, adriana
  skills/      start, kickoff, ship, daily, connect, level, check, security, checkpoint, rollback
  scripts/     checkpoint.sh, rollback.sh
  templates/   PRODUCT, playbook, plan, gates, report and more
  evals/       cases that check the skills fire on owners' real words
docs/
  ARCHITECTURE.md   how the kit is built: layers, ownership, the task flow, extending it
  decisions/        the kit's own architecture decision records
  RESEARCH.md       what each agent and the packaging are built on, with sources
examples/           real runs with every file the team wrote
tools/              check-skills, check-consistency, test-scripts (all run in CI)
TROUBLESHOOTING.md  fixes for install, update and first-run problems
CONTRIBUTING.md     where a change goes, the checks, how to release
```

How it is built, and why, is in [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Where it came from

Built and refined over months of building a real product, a mobile community
app, with Claude Code, then generalised for any product. Version 2 rewrote every
agent from research into how the best product people, designers, engineers and
testers work, and how AI agents fail. See `docs/RESEARCH.md` and `CHANGELOG.md`.

## License

MIT
