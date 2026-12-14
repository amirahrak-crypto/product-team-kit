# Gates: how we know it works

> Mike runs these; his run is the evidence. Christopher runs them while
> building, but his run is not evidence. Report real numbers ("212 passed,
> 0 failed"), never "tests pass".

| # | gate | command | proves | run it when | green today? |
| --- | --- | --- | --- | --- | --- |
| 1 | typecheck / lint | `<…>` | the code compiles and follows the rules | always | <yes/no/none> |
| 2 | unit tests | `<…>` | the logic is right | always | |
| 3 | integration / data | `<…>` | the server refuses what it should | data, permissions | |
| 4 | end-to-end / smoke | `<…>` | it actually runs, as a user would use it | anything a user runs | |
| 5 | visual | screenshots at 375 × 812 (and 320) | the owner can see what changed | anything visible | |
| 6 | accessibility scan | `<e.g. axe-core in Playwright, tags wcag2a wcag2aa wcag21aa wcag22aa>` | part of WCAG 2.2 AA (a scan never proves all of it) | anything visible | |
| 7 | clean install | `<npm ci | pnpm install --frozen-lockfile | …>` | the lockfile is complete and committed | dependencies changed | |
| 8 | AI evals | `<command that runs docs/plans/*-evals.md>` | the AI feature still meets its pass bar | prompt, model or AI code changed | |
| 9 | structure rules | `<e.g. npx depcruise src, lint-imports, ArchUnit tests>` | the boundaries in docs/architecture/rules.md hold | any code change | |

## How to run the product

<the command that starts it locally, and the address or entry point>

## Where tests live

Mike may write and edit **only** here: `<e.g. **/*.test.ts, tests/, e2e/>`,
plus eval sets and their sample files (`docs/plans/*-evals.md`, `<evals/>`).
Christopher may add tests here but never weaken, skip or delete one.

## Environments

No agent updates anything but development.

| environment | where | updated by |
| --- | --- | --- |
| development | <local> | anyone |
| <testing / demo / production> | <…> | **the owner only** |
