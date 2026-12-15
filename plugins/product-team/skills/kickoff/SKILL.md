---
name: kickoff
description: "Sets up the product team in a project: learns who the owner is and how they want to work (non-technical founder, product person, developer or team), writes PRODUCT.md and the team's files under docs/team/, points CLAUDE.md (and AGENTS.md when the project has one) at them, and takes a first checkpoint. Use once per project before the first ship, or again to change how the team works with the owner (\"set up the team\", \"תקים את הצוות\")."
argument-hint: "[one line about the product, optional]"
license: MIT
---

# Kick off the product team in this project

The team (Tony, May, Bobby, Carmela, Christopher, Mike, Adriana) works from a few files in the
project. This skill writes them. It is safe to run again: it never overwrites a
file that exists. It reports what is there and fills only what is missing. Run
again to change *Working with the owner*, it edits only that section, after
showing the change.

What the owner said: **$ARGUMENTS**

`${CLAUDE_PLUGIN_ROOT}` is this plugin's folder, two levels above this
skill's folder. If it appears unexpanded (outside Claude Code), use that path.

## 1 · Look before you ask

Work out quietly as much as you can:

- **What it is:** `README*`, `package.json` / `pyproject.toml` / `Cargo.toml` /
  `go.mod`, the top folders, any `CLAUDE.md`.
- **The gates:** the commands that prove the code is right, fastest first:
  typecheck or lint, unit tests, integration or data tests, end-to-end or smoke
  (Playwright, Cypress…), visual. Take them from scripts, `Makefile`, CI files,
  test folders. Run each cheap one once to record whether it is green today.
- **Where tests live,** so Mike knows the only places he may write.
- **The interface:** mobile, web, desktop, CLI or none; and its text direction.
- **Git:** `git rev-parse`. Checkpoints need git; if there is none, offer
  `git init`, do not run it unasked.
- **Who the owner probably is,** from how they write and what the repo shows:
  plain-language request and no tests or CI suggests `solo-nontechnical`;
  talk of users, scope and metrics suggests `product`; technical vocabulary and
  a tested repo suggests `developer`; several committers or CODEOWNERS suggests
  `team`.
- **Their language:** the one they write to you in.
- **A brand-new product:** if the folder has no product files yet, there is
  nothing to read and no gates to run. Say so in a line, ask the questions in
  step 2, and record the gates as "none yet": Mike proposes them on the first
  task.

## 2 · Ask once, everything together

In **one** message, ask only what you could not find, each with your best guess
as the default so they can answer "yes":

1. **The North Star:** in their own words, what this product is trying to
   become, and what it must never become. (Verbatim into `PRODUCT.md`.)
2. **Who it is for:** the real person who uses it, in a line or two.
3. **How you want to work with the team:** state your guess of their profile
   and what it means in practice, e.g. "I'll write to you in plain Hebrew, show
   you screenshots rather than code, and only stop to ask about money, users'
   data and anything you'll see. Right?" For a team, also ask who approves
   design, merging and data.
4. **What else needs their approval before work starts,** beyond the defaults.
5. **How much the team should work,** which is also how much of their plan or
   money it uses. Offer the three levels in one line each, in their words, and
   recommend **standard**: "Light: cheaper and quicker, fewer checks, good for
   trying ideas. Standard: the usual. Thorough: the strongest model and every
   check, two to three times the usage, for launches and money. I suggest
   standard; you can change it any time with `/product-team:level`." 

If they say "you decide", use your guesses and mark them *assumed*.

## 3 · Write the files

Copy each template from `${CLAUDE_PLUGIN_ROOT}/templates/` and fill it in.
Never overwrite an existing file.

| file in the project | template | what goes in |
| --- | --- | --- |
| `PRODUCT.md` | `PRODUCT.md` | North Star verbatim, who it is for, **Working with the owner**, the approval list |
| `docs/team/playbook.md` | `playbook.md` | as is; the owner may edit it, and the project's copy wins |
| `docs/team/conventions.md` | `conventions.md` | what you learned about how code and screens are done here; clear TODOs for the rest |
| `docs/team/gates.md` | `gates.md` | the gates, their commands, what each proves, today's result, where tests live |
| `docs/team/decisions.md` | `decisions.md` | empty log, plus anything the owner decided in step 2 |
| `docs/team/status.md` | `status.md` | what exists today, in a few lines |
| `docs/team/known-gaps.md` | `known-gaps.md` | blind spots you already see (no e2e test, only the happy path…) |
| `docs/team/user-view.md` | `user-view.md` | empty; Adriana fills it |
| `docs/team/security.md` | `security.md` | as is; Mike fills it on his first check or review |
| `docs/design/notebook.md` | `notebook.md` | only if the product has an interface |
| `docs/architecture/overview.md` | `architecture/overview.md` | the parts you found in step 1 and what connects them, short |
| `docs/architecture/rules.md` | `architecture/rules.md` | as is, plus any boundary the code already keeps |
| `docs/architecture/debt.md` | `architecture/debt.md` | empty, or the structural problems you already see |

Copy, as they are, the shapes the agents fill in, so the project holds
everything it needs and the owner can adjust them: `plan.md`, `report.md`,
`notebook.md`, `architecture/design-note.md` and `architecture/adr.md`, into
`docs/team/templates/` (keeping the `architecture/` folder).

Create `docs/plans/`, `docs/reports/`, `docs/design/specs/`, `docs/integrations/`,
`docs/architecture/decisions/`, `docs/team/areas/` (one file per area of the
product, written as the team learns it) and `docs/screenshots/` (each with a
`.gitkeep`).

Checkpoints need no file: they are git tags, listed with
`/product-team:rollback` or `rollback.sh --list`.

Append `${CLAUDE_PLUGIN_ROOT}/templates/claude-md-section.md` to `CLAUDE.md`
(create it if missing), unless that section is already there. If the project
has an `AGENTS.md` (the open format that Codex, Cursor, VS Code and other
agents read), add the same section there too, unless it is already there. Do
not create an `AGENTS.md` unless the owner says they also work with one of
those tools.

## 4 · First checkpoint

If this is a git repository, run the `product-team:checkpoint` skill with the
name `kickoff`.

## 5 · Tell the owner

In their language and at their profile's depth, in a few lines: what was set
up, which gates are green and which are red or missing (a red gate on day one is
a finding, not a failure), how the team will work with them, and what to type
next:

- `/product-team:ship <what you want>`: one request through the whole team
- `/product-team:daily [goal]`: plan and run today's work
- `/product-team:check <what it's for>`: have the team check work you wrote
- `/product-team:connect <service>`: step-by-step help connecting a service
- `/product-team:security [review | question]`: is the users' data safe? A
  security and privacy check, or an answer, in plain words
- `/product-team:level [light|standard|thorough]`: how much the team works, and
  how to see what it used (`/usage`)
- `/product-team:checkpoint <name>` and `/product-team:rollback`: save and undo
- `/product-team:start`: whenever they're unsure, where things stand and the
  one next step
