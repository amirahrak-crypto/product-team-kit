# Structure rules

> The boundaries every change keeps. Christopher builds to them, Carmela and
> Mike check them. A rule that a tool can check is listed in
> `docs/team/gates.md`.

- Each module is used through its public functions, never by reaching into its files.
- Each outside service, and the AI model, is called from exactly one module.
- Logic that exists is reused, not copied.
- Stored data changes in reversible steps; nothing is lost on the way.
- Permission rules are enforced on the server, not only hidden on screen.
- <project-specific rules>
