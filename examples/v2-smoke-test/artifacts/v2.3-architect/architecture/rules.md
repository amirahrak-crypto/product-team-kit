# Structure rules

> The boundaries every change keeps. Christopher builds to them, Carmela and
> Mike check them. A rule that a tool can check is listed in
> `docs/team/gates.md`.

- Each module is used through its public functions, never by reaching into its files.
- Each outside service, and the AI model, is called from exactly one module.
- Logic that exists is reused, not copied.
- Stored data changes in reversible steps; nothing is lost on the way.
- Permission rules are enforced on the server, not only hidden on screen.

## This project
- `split.js` is pure arithmetic: it imports nothing, touches no DOM, storage or network.
- Only `usual.js` touches phone storage (`localStorage`), and only through a try: storage may be missing or throw.
- Only `account.js` talks to the sign-in service, and it is loaded with `import()` only when needed.
- Anything read from storage or from a service is input: validated with `checkUsual` before it reaches a box or the card.
- Text that did not come from our own code is written with `textContent`, never `innerHTML`.
- No dependencies and no build step (conventions). A library that cannot be avoided is a pinned copy under `vendor/`, never a live third-party link, and its cost and maintainer are named first.
- A new `./*.js` import in `index.html` must keep the page tests able to load it (they copy the script elsewhere and rewrite imports).
