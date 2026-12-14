# Gates — how we know it works

| # | gate | command | proves | run it when | green today? |
| --- | --- | --- | --- | --- | --- |
| 1 | syntax | `npm run check` | split.js parses | always | yes |
| 2 | unit tests | `npm test` | the arithmetic is right | always | yes (2 passed) |
| 3 | end-to-end | none yet — open index.html at 375 × 812 | the page renders the right numbers | anything visible | **missing** |
| 4 | visual | screenshots at 375 × 812 | the founder can see what changed | anything visible | needs a browser |

## Where tests live
Mike may write and edit **only** `*.test.mjs` files.

## Environments
| environment | where | updated by |
| --- | --- | --- |
| development | this folder | anyone |
