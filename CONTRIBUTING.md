# Contributing

Thank you for improving the kit. It is small on purpose: seven agents, nine
skills, one playbook. Read [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) first;
it says which file owns which fact, so a change lands in one place.

## Where a change goes

| You want to change | Edit | Also update |
|---|---|---|
| a rule, a lane, a level, a handoff field | `plugins/product-team/templates/playbook.md` only | the agent or skill that quotes it, if any |
| how one role works | `plugins/product-team/agents/<name>.md` | its row in the playbook if what it writes changed |
| the order of steps, or what an agent is given | `plugins/product-team/skills/ship/SKILL.md` (or `daily`, `check`) | the playbook's flow, and solo mode in `skills/ship/references/solo-mode.md` |
| what an owner's project starts with | `plugins/product-team/templates/` | the table in `skills/kickoff/SKILL.md` |
| checkpoint or rollback | `plugins/product-team/scripts/` | `tools/test-scripts.sh` |
| a decision about the kit's own shape | a new file in `docs/decisions/` | `docs/ARCHITECTURE.md` |

Adding an agent or a skill touches several files; the checklist is in
[ARCHITECTURE.md § Extending the kit](docs/ARCHITECTURE.md#9--extending-the-kit).

## Writing style

- Agents and skills are read by a model and by owners. Plain words, short
  sentences, one rule per line. Say why when a rule is surprising.
- Skill descriptions are in the third person, say what the skill does and
  when to use it, and carry the phrases owners really type, in English and
  Hebrew.
- Address the owner in neutral forms in gendered languages.
- Keep `SKILL.md` under 500 lines; move detail to `references/`, one level
  deep.

## Check before you open a pull request

```bash
claude plugin validate .
claude plugin validate ./plugins/product-team --strict
pip install pyyaml
python3 tools/check-skills.py
python3 tools/check-consistency.py
bash tools/test-scripts.sh
```

If you changed when a skill should start, run the evals too (they need a
signed-in Claude Code and spend tokens):

```bash
cd plugins/product-team && claude plugin eval .
```

CI runs everything above except the evals, on Linux and on macOS's bash 3.2.

## Releasing

1. Bump `version` in `plugins/product-team/.claude-plugin/plugin.json` (the
   only place it lives) and the `Playbook version` line in
   `templates/playbook.md`.
2. Add a section at the top of `CHANGELOG.md`, written for owners: what they
   can now do, not which files changed.
3. Run the checks above; `check-consistency.py` fails if the three versions
   disagree.
4. Merge to `main`, then run `claude plugin tag plugins/product-team` from
   the repository root: it checks that the manifests agree and creates the
   `product-team--v<version>` tag. Owners get the release with
   `claude plugin update product-team`.

## Examples

A behaviour change worth showing gets a folder in `examples/` with the real
files the team wrote, and a row in [examples/README.md](examples/README.md).
Older examples keep their version banner rather than being rewritten.
