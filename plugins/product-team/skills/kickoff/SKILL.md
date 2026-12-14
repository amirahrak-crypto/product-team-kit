---
name: kickoff
description: Set up the product team in this project — write PRODUCT.md (the founder's North Star), the team's playbook, conventions, gates, decisions and status files, point CLAUDE.md at them, and take a first checkpoint. Run once per project, before the first /product-team:ship.
argument-hint: "[one line about the product, optional]"
disable-model-invocation: true
---

# Kick off the product team in this project

The team (Tony, Christopher, Mike, Adriana, May) works from a few files in the
project. This skill writes them. It is safe to run again: it never overwrites a
file that exists — it reports what is already there and fills only what is
missing.

What the founder said: **$ARGUMENTS**

## 1 · Look before you ask

Read the project, quietly, and work out as much as you can:

- What it is: `README*`, `package.json` / `pyproject.toml` / `Cargo.toml` /
  `go.mod` / etc., the top-level folders, any existing `CLAUDE.md`.
- **The gates** — the commands that prove the code is right, in order from
  fastest to slowest: typecheck/lint, unit tests, integration/database tests, an
  end-to-end or smoke run (Playwright, Cypress…), anything visual. Take them from
  `package.json` scripts, `Makefile`, CI files (`.github/workflows/*`), test
  folders. Run each once if it is cheap, to record whether it is green today.
- Where tests live (so Mike knows the only places he may write).
- Whether it has a user interface, and whether it is mobile, web, desktop or CLI.
- Whether it is a git repository (`git rev-parse`). Checkpoints and rollback need
  git; if there is none, say so and offer `git init` — do not run it unasked.
- The language the founder writes to you in.

## 2 · Ask only what you could not find — once, together

In **one** message, ask at most these, each with your best guess as the default
so the founder can answer "yes":

1. **The North Star** — in their own words, what this product is trying to
   become and what it must never become. (Their words go into `PRODUCT.md`
   verbatim; do not polish them.)
2. **Who it is for** — the real person who uses it, in one or two lines.
3. **What needs their approval before work starts**, beyond the defaults
   (identity, permissions, money, deleting or changing what users wrote).

If `$ARGUMENTS` or the existing docs already answer one, don't ask it. If the
founder says "you decide", use your guesses and mark them *assumed* in the file.

## 3 · Write the files

Copy each template from `${CLAUDE_PLUGIN_ROOT}/templates/` and fill it in. Never
overwrite an existing file.

| file in the project | template | what goes in |
| --- | --- | --- |
| `PRODUCT.md` | `PRODUCT.md` | the North Star verbatim, who it is for, the founder's language, the approval list |
| `docs/team/playbook.md` | `playbook.md` | as is — the founder may edit it later; the project's copy wins over the plugin |
| `docs/team/conventions.md` | `conventions.md` | what you learned about how code and screens are done here; leave clear TODOs for the rest |
| `docs/team/gates.md` | `gates.md` | the gates you found, their commands, what each proves, today's result, where tests live |
| `docs/team/decisions.md` | `decisions.md` | empty log, plus anything the founder said in step 2 |
| `docs/team/status.md` | `status.md` | what exists today, in a few lines |
| `docs/team/known-gaps.md` | `known-gaps.md` | blind spots you already noticed (e.g. no e2e test, tests only for the happy path) |
| `docs/team/user-view.md` | `user-view.md` | empty — Adriana fills it on her first pass |
| `docs/team/checkpoints.md` | `checkpoints.md` | empty log |
| `docs/design/notebook.md` | `notebook.md` | only if the product has a user interface |

Create `docs/plans/`, `docs/reports/` and `docs/screenshots/` (with a `.gitkeep`).

Then add the section in `${CLAUDE_PLUGIN_ROOT}/templates/claude-md-section.md` to
the end of `CLAUDE.md` (create `CLAUDE.md` if there is none). That section is
what makes every session — and every agent — find the team's files.

## 4 · First checkpoint

If this is a git repository, run the `product-team:checkpoint` skill with the
name `kickoff`. It commits only the files this skill wrote, never the founder's
unrelated uncommitted work.

## 5 · Tell the founder

In their language, in a few lines: what was set up, which gates are green and
which are red or missing (a red gate on day one is a finding, not your failure),
and what to type next:

- `/product-team:ship <what you want>` — one request through the whole team
- `/product-team:daily [today's goal]` — plan and run today's iteration
- `/product-team:checkpoint <name>` and `/product-team:rollback` — save and undo
