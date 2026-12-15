# Examples

Each example is a real run, kept with the files it produced, so you can check
every claim. Where Claude Code couldn't sign in inside the build container,
each agent's own prompt ran as a subagent and the main session conducted, as
the plugin does.

| Example | Kit version | What it shows |
|---|---|---|
| [demo-walkthrough](demo-walkthrough/WALKTHROUGH.md) | 1.0 (five agents) | One feature from request to report on a small app: criteria first, independent checks, a found bug, NOT DONE until seen on a phone, and a rollback that works. The project as the team left it is in `tip-split/`. |
| [v2-smoke-test](v2-smoke-test/README.md) | 2.0 to 2.3 | The researched agents under pressure: Mike catches five planted wrong fixes, Bobby designs an email feature with no account or cost, the cost levels, and Carmela designing a data change and catching a planted structural mess. |
| [v2.4-solo-mode](v2.4-solo-mode/README.md) | 2.4 | The whole flow with no agents (as in Claude chat or Codex): what holds, what can't, and what the run changed in the kit. |
| [v2.5-security-review](v2.5-security-review/README.md) | 2.5 | Mike reviews a notes app with twelve planted security and privacy problems, finds all twelve, ignores a harmless decoy key, and answers the owner's question in Hebrew from the product's own code. |

The agents have changed since the earlier runs; each example's banner says what
it was recorded with. The rules they show still hold.
