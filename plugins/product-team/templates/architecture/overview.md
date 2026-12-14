# How the product is built

> Kept short on purpose: every agent reads this at the start of a task. Carmela
> keeps it current.

```mermaid
flowchart LR
  user([The user]) --> app[<the app>]
  app --> data[(<where data is stored>)]
  app --> svc[<outside service>]
```

## The parts
- **<part>:** <what it does, in one line> · lives in `<folder>`

## What crosses between them
- <part A> → <part B>: <what, and how>

## Where things are decided
`docs/architecture/decisions/` holds the decisions that are hard to undo.
