---
name: start
description: "Shows someone new to the product team how to begin, in their language and one step at a time: checks what this setup supports (the team's agents, git, whether the team is set up in this project), says in a few lines what the team does, and gives the one next step. Use when the owner has just installed the team, asks what it can do, how to start or how to use it, or seems unsure what to do next (\"how do I start\", \"what can the team do\", \"איך מתחילים\", \"מה הצוות יודע לעשות\")."
argument-hint: "[your question, optional]"
license: MIT
---

# Start here

What the owner said: **$ARGUMENTS**

The goal is that they leave knowing the **one** next thing to do, not a manual.
Many owners are not technical and may be trying this for the first time. Never
run kickoff or any other step from here unasked.

## 1 · Look quietly

- **Their language:** the one they write in. If `PRODUCT.md` exists, follow its
  *Working with the owner* section.
- **Is the team set up here?** `PRODUCT.md` and `docs/team/playbook.md` exist.
- **Can you call the team's agents?** You have a tool for subagents and
  `product-team:tony` is among them (Claude Code, Cowork). If not, the team runs
  in solo mode (`../ship/references/solo-mode.md` from this skill's folder).
- **Is there a project to work on?** A folder with the product's files, and
  whether it is a git repository. Checkpoints need git. *Product files* means
  anything besides `.git` and the team's own files: code, a README, designs,
  notes. A folder with only `.git`, or nothing at all, is empty.

## 2 · Answer short

In their language, at most six short lines, no table. In a language with
gendered forms (Hebrew, for example), use neutral forms until you know how the
owner speaks of themselves.

1. One sentence on what the team is: "Seven specialists who plan, design,
   build and check your product, and call nothing done until it's proved."
   Leave the role names for later.
2. The one next step that fits where they are. Take the **first** case that
   matches, in this order:
   - **No project folder** (a plain chat): the team works on a product's
     files, so it works best in Claude Code or Cowork with the folder open.
     Here it can plan and design: "Tell me what you want to build, and I'll
     plan it with the team."
   - **The folder is empty:** ask whether the product is in another folder, or
     whether to start a new product here. A new product starts with setting
     up the team (in Claude Code, `/product-team:kickoff`); if there is no git
     yet, say that turning it on comes first.
   - **Product files, no git:** checkpoints need git, so the first step is to
     turn it on. Offer to run `git init`, then kickoff. Don't run either
     unasked.
   - **Product files, not set up:** "Say *set up the team* and I'll start. It
     asks a few questions once, including how much the team should work." In
     Claude Code, add that the same step is typed as `/product-team:kickoff`.
   - **Set up:** "Tell me what you want built or fixed, in your own words."
     In Claude Code, add the example `/product-team:ship add a dark mode`.
3. If the team's agents can't run here, one line: "In this app one assistant
   plays each role in turn."
4. End with **one** question that leads to the next step, matching the case:
   - No project folder: "What would you like to build?"
   - Empty folder: "Is your product in another folder, or shall we start a
     new one here?" (a yes to starting here is not yet a yes to kickoff: ask
     that next).
   - No git: "Shall I turn on git and then set up the team?"
   - Not set up: "Shall I start setting up the team now?" (their yes makes
     kickoff an asked step).
   - Set up: "What would you like the team to do first?"

## 3 · If they ask for more

- **What the team can do,** one line each, in the form they type it (in
  Claude Code, `/product-team:<name>`; elsewhere, by name or in plain words):
  `kickoff` set up the team · `ship` one request through the whole team ·
  `daily` plan and run today's work · `connect` help connecting an outside
  service, one step at a time · `security` is the users' data safe, a
  check or an answer in plain words · `level` how much the team works, and what it
  uses of your plan · `check` check code written outside the team ·
  `checkpoint` / `rollback` save a point and go back to it · `start` this
  guide.
- **Who is on the team,** one line each, only if they ask: Tony leads and
  decides when it's done · May designs · Bobby helps connect outside services ·
  Carmela keeps the code's structure sound · Christopher builds · Mike tests,
  tries to break it and guards security and privacy · Adriana uses it like a real user.
- **Something doesn't work:** the fixes are in `TROUBLESHOOTING.md` at
  https://github.com/amirahrak-crypto/product-team-kit. The two most common:
  the commands don't appear (run `/reload-plugins`, or restart the app), and
  an update didn't arrive (in the terminal, not the chat:
  `claude plugin marketplace update product-team-kit`, then
  `claude plugin update product-team@product-team-kit`, then restart).
