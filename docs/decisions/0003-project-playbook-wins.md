# 0003 · The project's copy of the playbook wins

- Status: accepted (v2.4)

## Context

Rules live in the playbook, but each agent also needs its own level table and
defaults, because an agent runs without the playbook in its context unless it
reads it. That duplicates facts. An owner who edits the rules must change one
file, and the team must follow that file, even after the plugin updates.

## Decision

- `kickoff` copies the playbook (and the templates) into the project, at
  `docs/team/`. That copy is the owner's and outranks the plugin.
- Each agent keeps short defaults so it works alone, plus one sentence: where
  the project's playbook sets its level differently, the playbook wins.
- The playbook carries a version line. `ship` compares it with the plugin's
  and tells the owner once when theirs is older; sections missing from it
  fall back to the plugin's defaults, said once.

## Consequences

- One file to change for an owner; a plugin update never overwrites their
  rules.
- Defaults appear in two places by design. `tools/check-consistency.py` and
  the version line keep the drift visible rather than pretending there is
  none.

## Alternatives considered

- **Agents read only the plugin's playbook.** The owner couldn't change rules
  without forking the plugin.
- **No defaults in the agents.** An agent called on its own, or in solo mode,
  would have nothing to go on.
