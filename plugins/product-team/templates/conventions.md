# Conventions — how code and screens are done here

> Christopher reads this before every change; Mike, Adriana and May before every
> check. Most rules here should carry their **reason** — the reason is what stops
> a correct-looking change from being wrong. Changes to this file are proposed
> and the founder approves them.

## Code
- Language / framework: <…>
- Folder layout: <where screens, logic, data and tests live>
- Generated files (never hand-edit; change the source and regenerate): <…>
- Comments: the *why*, not the *what*

## Screens (if the product has any)
- Target sizes: 375 × 812 (phone), 320 for wrap checks <, desktop sizes if any>
- Text direction: <left-to-right | right-to-left>
- Colours, type, spacing: <design tokens file, or the rules in words>
- Components: <what to reuse; what is deliberately NOT a component here>
- Approved screenshots / visual baselines: <path, if any>

## Areas
Area files live in `docs/team/areas/<area>.md` — one per part of the product
that has its own rules (for example data, permissions, payments, the map). Tony
lists the ones a task touches under AREAS TOUCHED.
