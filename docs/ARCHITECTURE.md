# Architecture

How the kit is built, why, and where each fact lives. For what each agent
knows and the research behind it, see [RESEARCH.md](RESEARCH.md); for the
decisions in full, [decisions/](decisions/).

## 1 · The idea

A product team is trustworthy because of **separated powers**: whoever builds
doesn't grade their own work, criteria are written before the code, and every
verdict rests on evidence. Language models drift toward the opposite: they
mark their own homework, accept a plausible claim, and loop. The kit turns the
team's discipline into structure: who may write what, who sees what, and in
what order, so that the good outcome doesn't depend on any one agent behaving
well.

## 2 · Layers

```mermaid
flowchart TB
  M["Marketplace<br/>.claude-plugin/marketplace.json"] --> P["Plugin<br/>plugins/product-team/.claude-plugin/plugin.json"]
  P --> S["Skills: entry points and orchestration<br/>skills/*/SKILL.md"]
  P --> A["Agents: role behaviour<br/>agents/*.md"]
  P --> T["Templates: the project's files<br/>templates/"]
  P --> X["Scripts: git mechanics<br/>scripts/*.sh"]
  S -- "call, with file paths" --> A
  S -- "kickoff copies" --> PF
  T -- "copied once" --> PF["The owner's project<br/>PRODUCT.md · docs/team/ · docs/architecture/ · plans · reports"]
  A -- "read and write" --> PF
  S -- "run" --> X
  X -- "tags and commits" --> G[("git")]
```

| Layer | Owns | Never owns |
|---|---|---|
| **Skills** (`start`, `kickoff`, `ship`, `daily`, `check`, `security`, `connect`, `level`, `checkpoint`, `rollback`) | the order of steps, what each agent is given and withheld, when the owner is asked | how a role does its job |
| **Agents** (Tony, May, Bobby, Carmela, Christopher, Mike, Adriana) | how one role works: what to read, what it may write, its output format | the flow, the other roles |
| **Playbook** (`templates/playbook.md`, copied into the project) | every rule and tunable: lanes, levels, severity, verdicts, DONE, handoff fields, who writes which file | anything specific to Claude Code's version |
| **`PRODUCT.md`** (in the project) | the owner: North Star, profile, language, approvals, the level | rules for the team |
| **Scripts** | checkpoint and rollback mechanics | any decision; they do what the skill asked |

Precedence, from strongest: the owner's words in this task, the project's
`PRODUCT.md`, the project's `docs/team/playbook.md`, the skills, the agents'
own defaults. Agents say this in one line each, so an owner who edits the
playbook changes the team's behaviour without touching the plugin.

## 3 · One task, end to end

```mermaid
sequenceDiagram
  actor O as Owner
  participant C as Conductor (ship skill, main session)
  participant T as Tony
  participant D as Bobby / Carmela / May
  participant B as Christopher
  participant K as Mike ‖ Adriana ‖ Carmela review
  O->>C: request, in their words
  C->>T: PLAN: the request verbatim
  T-->>C: plan file (criteria AC-n), lane, RUNS, approval?, cost
  opt only where RUNS says
    C->>D: the plan file (+ earlier specs)
    D-->>C: spec / design note / directions
  end
  C->>O: ONE message: questions, approval, direction
  O-->>C: answers
  C->>C: checkpoint (if CHECKPOINT FIRST)
  C->>B: the plan file + specs
  B-->>C: CHANGED · HOW TO RUN IT · UNSURE · (WHAT SHOULD HAPPEN · PROOF withheld)
  C->>K: owner's words + plan file + CHANGED · HOW TO RUN IT · UNSURE
  K-->>C: verdict per AC-n, with evidence
  loop at most two rounds, on a blocker
    C->>B: the findings, verbatim
    C->>K: everything again
  end
  C->>T: CLOSE: everything, now unwithheld, + the work used
  T-->>C: DONE / NOT DONE / AWAITING YOUR APPROVAL + report
  C->>O: the report, in their language
```

**Handoffs are file paths,** not retellings: the plan file, the specs and the
report are the single truth, and every hop that paraphrases loses something.
The handoff table in the playbook lists every field; the `ship` skill maps
each produced field to the step that consumes it.

## 4 · How independence is made, not hoped for

| Mechanism | Where |
|---|---|
| The checkers never receive the builder's WHAT SHOULD NOW HAPPEN or PROOF | `ship` step 4 |
| Criteria and the tests they license are fixed before the build; Mike flags any test change he didn't make | Tony PLAN, playbook rule 3 |
| Only Christopher writes product code; after every check the conductor compares `git diff` with his CHANGED list and reverts anything a checker touched | playbook rule 1, `ship` step 4 |
| A PASS needs a command and its output, a screenshot or a reproduced flow; otherwise NOT TESTED | playbook rule 2 |
| Tony decides DONE against six conditions, on the checkers' evidence, never the builder's | Tony CLOSE |
| Two failed fix rounds, then stop | playbook rule 6 |
| A high security risk blocks DONE; only the owner can accept it, in their own words, recorded in `decisions.md`; the conductor never suggests accepting | Mike's risk table, Tony CLOSE, playbook rule 16 |

Agents don't see the conversation and can't call each other, so these rules
can't be skipped by an agent deciding to be helpful. The one exception is
solo mode (section 8).

Security and privacy follow the same split. Carmela designs who sees what and
where that rule is enforced, Bobby decides which keys exist and what each
outside service receives, Christopher builds it, and Mike proves it: with two
test accounts on every change that touches users' data, and in a full review
on `/product-team:security`. He never attacks a live system without the
owner's yes and never asks to see a key. Why this is Mike's job and not an
eighth agent's: [ADR 0007](decisions/0007-security-in-mike.md).

## 5 · Two dials: lanes and levels

**Lanes** (direct, quick, normal, full) scale the **process** to the risk;
Tony picks one per task. **Levels** (light, standard, thorough) scale the
**effort and spend** to the owner's budget; the owner picks one per project
or per task. They are separate because a cheap task can be risky (a one-line
change to a payment) and an expensive one safe (a big new screen).

A **floor** joins them: in a sensitive area (sign-in, permissions, money,
users' data), the checks never drop below the standard level, whatever the
owner's level, and the plan says so. No level removes the tests, the
independent check, the criteria or the owner's approvals.

## 6 · Files in the owner's project, and who writes them

| File | Written by |
|---|---|
| `PRODUCT.md` | kickoff, then the owner |
| `docs/team/playbook.md`, `conventions.md`, `templates/` | kickoff, then the owner |
| `docs/plans/`, `docs/reports/` | Tony |
| `docs/team/status.md` | Tony and the conductor only |
| `docs/team/gates.md` | kickoff, then Mike (new gates) |
| `docs/team/known-gaps.md` | Mike |
| `docs/team/security.md` (the security register) | Mike |
| `docs/team/user-view.md`, `docs/screenshots/` | Adriana |
| `docs/design/` | May |
| `docs/integrations/` | Bobby |
| `docs/architecture/` | Carmela |
| `docs/team/decisions.md` | the conductor, from the owner's answers |
| product code and its tests | Christopher (and Mike, tests only) |

## 7 · Checkpoints and rollback

A checkpoint snapshots the working tree through a throwaway git index and tags
the snapshot `checkpoint/<name>`: the branch, the staging area and the files
are untouched, and the tags are the only record. A rollback saves the current
state as a checkpoint first, restores the product's files, keeps the team's
memory (`docs/team/`, `docs/plans/`, `docs/reports/`,
`docs/architecture/decisions/`), and records one new commit. Nothing is ever
force-pushed or rewritten, so every step can be undone. The scripts are
written for bash 3.2 (macOS) and later, and CI tests them on both. See [ADR 0004](decisions/0004-checkpoints-as-tags.md).

## 8 · Running outside Claude Code

The skills follow the open [Agent Skills](https://agentskills.io)
standard, so they load in Claude Code, Cowork, Claude chat, Codex and VS Code.
The agents are Claude Code and Cowork only. Where they can't run, the skills
switch to **solo mode** (`skills/ship/references/solo-mode.md`): one assistant
plays each role from the agent's own file. What survives is **time order**:
the plan and Mike's checks are written before the code, and nobody edits them
after. What doesn't survive is who sees what, so the report says the checks
weren't independent. Paths fall back from `${CLAUDE_PLUGIN_ROOT}` to the
skill's own folder, and kickoff adds the team's pointer to `AGENTS.md`. See
[ADR 0006](decisions/0006-solo-mode.md).

## 9 · Extending the kit

- **A new agent:** `agents/<name>.md` (frontmatter `name`, `description`,
  `tools`); its row in the playbook's team table and handoff table; where
  `ship` calls it and what it is given; its line in `claude-md-section.md`,
  both READMEs, `plugin.json`'s description, `start`'s team list; then
  `python3 tools/check-consistency.py`.
- **A new skill:** `skills/<name>/SKILL.md` with a third-person description
  that says when to use it; a line in `start`, both READMEs and kickoff's
  closing list; an eval case under `evals/`; then both check scripts.
- **A new rule or tunable:** the playbook only. Agents and skills point to it.

## 10 · Quality gates

| Check | What it proves | Where |
|---|---|---|
| `claude plugin validate . && claude plugin validate ./plugins/product-team --strict` | manifests, frontmatter, directory rules | CI |
| `tools/check-skills.py` | every skill meets the Agent Skills spec and its relative links resolve | CI |
| `tools/check-consistency.py` | agent and skill lists and counts agree across files; markdown links resolve; versions agree | CI |
| `shellcheck` and the script tests on Linux and macOS | checkpoint and rollback behave, on bash 3.2 too | CI |
| `claude plugin eval` | skills fire on owners' real words, with and without the plugin | `plugins/product-team/evals/`, run locally |
| the examples | the team's behaviour on real tasks, with every file kept | `examples/` |
