# Gates — how we know it works

> Mike runs these; his run is the evidence. Christopher may run them while
> developing, but his run is not evidence. Report real numbers ("212 passed, 0
> failed"), never "tests pass".

| # | gate | command | proves | run it when | green today? |
| --- | --- | --- | --- | --- | --- |
| 1 | typecheck / lint | `<…>` | the code compiles | always | <yes/no/none> |
| 2 | unit tests | `<…>` | the logic is right | always | |
| 3 | integration / data | `<…>` | the server refuses what it should | data, permissions | |
| 4 | end-to-end / smoke | `<…>` | the app actually runs, as a user would use it | anything a user runs | |
| 5 | visual | screenshots at 375 × 812 | the founder can see what changed | anything visible | |

## Where tests live

Mike may write and edit **only** here: `<e.g. **/*.test.ts, tests/, e2e/>`

## Environments

Where the product runs, and who may update each one. No agent updates anything
but development.

| environment | where | updated by |
| --- | --- | --- |
| development | <local> | anyone, automatically |
| <testing / demo / production> | <…> | **the founder only** |
