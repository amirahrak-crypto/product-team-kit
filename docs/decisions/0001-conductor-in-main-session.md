# 0001 · The flow runs in the main session; agents never call each other

- Status: accepted (v2.0)

## Context

Claude Code runs subagents in their own context and returns one answer to
whoever called them. Subagents can't call other subagents, and they don't see
the conversation. A team flow needs someone to keep the order, decide who gets
what, and talk to the owner.

## Decision

The `ship`, `daily` and `check` skills run in the main session and act as the
**conductor**. They call each agent, pass it file paths, read its answer, and
decide the next step from the playbook. Agents only do their role and return a
fixed-format answer. Tony makes the decisions that need judgement (lane, RUNS,
DONE); the conductor makes none of them.

## Consequences

- The order of steps can be read in one file and changed in one place.
- Agents stay small and swappable: one role, one output format.
- The owner talks to one voice, and is asked once per task (step 2), not by
  each agent.
- The main session's context grows with each answer, so agents return short
  fixed blocks and write their detail into files.

## Alternatives considered

- **A lead agent that orchestrates the others.** Not possible: subagents can't
  call subagents.
- **Hooks that chain agents.** Hidden control flow, hard for an owner to read
  or change, and hooks don't load in Claude chat.
