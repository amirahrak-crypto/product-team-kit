# <Task, in the owner's words> · design · <YYYY-MM-DD>

> Written by Carmela before any code exists. Christopher builds to it; Carmela
> reviews against it. Plan: docs/plans/<file>

## Shape
<two or three sentences: which parts it touches, which new part it needs, what crosses between them>

## Where it goes
- <new piece> → <module / folder>, used through <its public functions>
- Outside service <name> → only through <module>
- AI model calls → only through <module> (pinned model, prompts in files, fallback, cost count)

## Boundaries
- <module A> may call <module B> through <front door>; must not touch <its insides>

## Data
- **Stored:** <shape, owner of each piece>
- **How it changes:** <add new → move data → switch → remove old>; how to roll back
- **Never lost:** <what is kept, and how that is checked>

## Security by design (new surface only)
- Pretending to be someone else: <rule>
- Changing what is not theirs: <rule>
- Seeing what is not theirs: <rule>
- Flooding it: <limit>

## When it grows
<what breaks first, at roughly what number of users or requests; what we would change then>

## What it costs to run
<per month at expected use; per user or request where it matters>

## Seeing it in production
<what is logged or measured; never secrets or personal data>

## Hard to undo (each has a record)
- <decision> → docs/architecture/decisions/<NNNN-title>.md

## Rejected
- <option>: <why not, one line>
