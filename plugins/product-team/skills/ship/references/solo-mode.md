# Solo mode: when the team's agents can't be called

Use this when you have no tool for calling subagents, or a call to
`product-team:tony` fails with "not found". That happens in Claude chat (it
ignores plugin agents) and in other apps that read Agent Skills (Codex, VS Code
and GitHub Copilot). Claude Code and Cowork run the agents; there, don't use
this file.

## Be honest about what changes

One assistant now plays every role. The separations that make the team
trustworthy rest on **who sees what**, and one assistant sees everything. What
still holds is **time order**: the criteria and the checks are written down
before the code exists, and nobody changes them afterwards. Solo mode keeps
that, and says plainly in the report that the checks weren't independent.

## How to run the flow

1. **Paths.** The agents' files are in the plugin's `agents/` folder, two levels
   up from this skill's folder (`../../agents/<name>.md` from `skills/ship/`).
   `${CLAUDE_PLUGIN_ROOT}` means that plugin folder. Templates are in
   `docs/team/templates/` in the project, or the plugin's `templates/`.
2. **Names.** Where the text says `/product-team:<skill>` or the
   `product-team:<skill>` skill, use the skill named `<skill>` in this app. If
   it can't be called, read `../<skill>/SKILL.md` and follow it.
3. **Play each role from its own file,** with that agent's rules. Keep the
   files the flow produces (plan, specs, design note, report, `gates.md`,
   `known-gaps.md`, `user-view.md`); skip the agents' answer blocks, which
   nobody else reads. Write the results of every check in one table in the
   report: criterion, how it was checked, the command or what was looked at,
   the result.
4. **The level** changes depth only (how many design directions, how deep the
   checks go). There is no model or effort per call. Count **role passes**
   (one per role you played, per round), not agent runs, and leave out the size.
5. **Tell the owner once,** inside the step-2 message if there is one, or at
   the top of the report if not: "In this app I can't call the team members
   separately, so I play each role in turn. The criteria and checks are written
   before the code, but the checks aren't independent; the report says so."

## The order, and what each role does differently

1. **Tony, PLAN**, as usual, written to the plan file before any product file
   is touched.
2. **Mike's checks first.** Right after the plan (and before any design or
   build), play Mike and add a section *How each criterion will be checked* to
   the plan file: for every `AC-n`, the command, test or look that will decide
   it, and at least one edge case aimed at breaking it. From here on, nobody
   edits the criteria or this section; Tony's CLOSE may only note a change,
   with the owner's yes.
3. **Bobby, Carmela, May** where the plan asks, as usual.
4. **The owner,** as usual (step 2 of the flow).
5. **Christopher** builds. He never weakens a test.
6. **Adriana first,** on the product files of the change only (`git diff --
   . ':(exclude)*test*'`), so the tests don't tell her what to expect.
   - With a browser: as usual, with screenshots.
   - Without a browser (most terminals): her step becomes the update to
     `user-view.md` and a short list of what the owner should look at on their
     phone, one step at a time. Criteria about how it looks stay NOT TESTED.
7. **Carmela REVIEW** where she designed.
8. **Mike** runs the checks written in step 2, then the gates, then tries to
   break it. Evidence is a command run **in this step** and its output; what
   you remember from building is not evidence. To plant a bug, work on a copy
   or use `git stash`, and confirm afterwards that the product files are
   exactly as Christopher left them (`git diff --stat` matches, or `cmp`).
   When the task touches users' data, sign-in, keys, an outside service, AI or
   a new dependency, run his security and privacy pass too, with two test
   accounts, exactly as his file says.
9. **Fix rounds** and **Tony, CLOSE** as usual. The team's own files
   (`docs/team/`, `docs/plans/`, `docs/reports/`, `docs/architecture/`) are not
   "outside the task".

## When you can't run anything

If this app can't run code or open the product (a plain chat with no code
tool), say which checks couldn't run. A criterion nobody ran is NOT TESTED,
never PASS, so Tony can't call the task DONE on it: report it as waiting for
the owner, with the exact steps to check it themselves, one at a time.

## The report

Add one line to the owner's report: "Checked in solo mode: one assistant
played every role, so the checks weren't independent."
