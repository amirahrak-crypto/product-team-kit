# How the product is built

> Kept short on purpose: every agent reads this at the start of a task. Carmela
> keeps it current. Updated 2026-12-14 (remember-split-settings design; parts
> marked *planned* do not exist yet).

```mermaid
flowchart LR
  user([Person at the table]) --> page[index.html page script]
  page --> split[split.js arithmetic]
  page --> usual[usual.js · planned]
  usual --> split
  usual --> ls[(phone storage · tip-split:usual)]
  page -. only when signing in · planned, Part B .-> account[account.js]
  account --> usual
  account --> svc[hosted sign-in service · chosen by Bobby]
```

## The parts
- **Page:** reads the inputs, renders the card, wires buttons · lives in `index.html` (inline module script)
- **Arithmetic:** pure `split()` / `roundUpShares()`, no imports · `split.js`
- **The usual (planned):** the only code that reads/writes the saved People and Tip % on this phone, and the one validator for them · `usual.js`
- **Account (planned, Part B, only if the owner approves):** the only code that talks to the sign-in service · `account.js`
- **Tests:** `*.test.mjs` with `node --test`; the page is tested through a stand-in DOM (`page.test.mjs`, `empty-tip.test.mjs`)

## What crosses between them
- Page → split.js: numbers in, `{ tip, grand, perPerson }` out, or an Error whose message the card shows.
- Page → usual.js: `loadUsual()` once on open; `saveUsual({ people, tipPct })` on tap. Results are objects, never thrown errors.
- usual.js → split.js: reuses its input rules to validate (no copied rules).
- Page → account.js (planned): loaded with `import()` only when needed, so the bill splits offline.

## Where things are decided
`docs/architecture/decisions/` holds the decisions that are hard to undo:
0001 (the usual's format on the phone), 0002 (sign-in service, Part B only).
