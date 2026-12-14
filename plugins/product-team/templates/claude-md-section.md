
## The product team

This project is built with a seven-agent team (the `product-team` plugin):
**Tony** plans and decides DONE, **May** designs, **Bobby** handles outside
services and the owner's setup steps, **Carmela** shapes the code's structure,
**Christopher** builds,
**Mike** verifies, **Adriana** checks what users see. Any session that changes
the product reads these first:

- `PRODUCT.md`: the North Star, who it is for, **how to work with the owner**,
  what needs approval
- `docs/team/playbook.md`: how a task flows, and the rules (the project's copy wins)
- `docs/team/conventions.md` · `docs/team/gates.md` · `docs/team/decisions.md`
- `docs/architecture/overview.md` and `rules.md`: how the code is shaped, and
  the boundaries every change keeps

Product requests go through `/product-team:ship <request>`; a day's work through
`/product-team:daily`; checking work you wrote yourself through
`/product-team:check`; connecting an outside service through
`/product-team:connect <service>`; how much the team works (and spends) through
`/product-team:level`. Whoever builds never declares it done.
