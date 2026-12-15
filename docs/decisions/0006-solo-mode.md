# 0006 · Skills follow the open standard; solo mode is an honest fallback

- Status: accepted (v2.4)

## Context

Agent Skills is now an open standard read by Claude Code, Claude chat, Cowork,
Codex, VS Code and others. Plugin agents, however, load only in Claude Code
and Cowork. Owners will meet the kit in apps where the agents can't run, and
the kit's value rests on separated roles.

## Decision

- Every skill meets the [Agent Skills spec](https://agentskills.io/specification):
  name rules, a third-person description that says when to use it, `license`,
  `compatibility` where needed, a body under 500 lines, references one level
  deep. `tools/check-skills.py` enforces it in CI.
- Where the agents can't run, `ship`, `check` and `daily` switch to **solo
  mode**: one assistant plays each role from that agent's own file, in the
  playbook's order. The plan and Mike's checks are written before any code
  and not edited after.
- The report always says when the checks weren't independent. A criterion
  nothing could run is NOT TESTED.

## Consequences

- The kit is useful everywhere skills load, without pretending to be the full
  team.
- Time order keeps part of the independence; the report is honest about the
  rest.
- One more path to test; `examples/v2.4-solo-mode/` keeps a full run.

## Alternatives considered

- **Refuse to run without agents.** Safe, but useless in most apps.
- **Run solo silently.** The owner would trust checks that weren't
  independent.
