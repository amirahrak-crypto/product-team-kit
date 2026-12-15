# Decision records

The kit's own architecture decisions, one file each, in the
[MADR](https://adr.github.io/madr/) shape: the situation, what was decided,
what it costs, and what else was considered. A decision is never edited after
it is accepted; a later one supersedes it and says so.

| # | Decision | Status |
|---|---|---|
| [0001](0001-conductor-in-main-session.md) | The flow runs in the main session; agents never call each other | accepted, v2.0 |
| [0002](0002-handoff-paths-withhold-claims.md) | Hand off file paths, and withhold the builder's claims from the checkers | accepted, v2.0 |
| [0003](0003-project-playbook-wins.md) | The project's copy of the playbook wins over the agents' defaults | accepted, v2.4 |
| [0004](0004-checkpoints-as-tags.md) | Checkpoints are git tags; a rollback is a new commit that keeps the team's memory | accepted, v2.4 |
| [0005](0005-lanes-and-levels.md) | Two dials, lanes for risk and levels for spend, with a safety floor | accepted, v2.2 |
| [0006](0006-solo-mode.md) | Skills follow the open standard; solo mode is an honest fallback | accepted, v2.4 |
| [0007](0007-security-in-mike.md) | Security and privacy live in Mike, not in an eighth agent | accepted, v2.5 |

The architecture these add up to is in [../ARCHITECTURE.md](../ARCHITECTURE.md).
Decisions about the owner's product, which Carmela writes, live in the owner's
project under `docs/architecture/decisions/`, not here.
