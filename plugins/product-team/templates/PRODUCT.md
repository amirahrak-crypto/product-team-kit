# <Product name>

## North Star

> **The owner's own words, <YYYY-MM-DD>. Verbatim; do not paraphrase them when
> you quote them.** Every agent reads this first. It is what the team is for.

<What this product is trying to become, in the owner's words. What it must
never become. How high the bar is.>

Treat this as **direction, not a specification.** If you see a substantially
better interaction, architecture or product pattern that serves the larger
vision, **surface it** as a choice the owner can make. Never build around a rule
quietly.

## Who it is for

<The real person who uses this: where they are, what device, what language,
what they are in a hurry about, how comfortable they are with technology.>

## Working with the owner

Every agent reads this section before it writes anything meant for the owner.

- **Who the owner is:** <solo-nontechnical | product | developer | team>
- **Language for the owner:** <e.g. Hebrew>. Code, commits and file names stay
  in English.
- **Show me:** <outcomes | outcomes + criteria | outcomes + criteria + diffs and commands>
- **Approve the plan before building:** <only for what is listed below | always>
- **Terms:** <e.g. "explain every technical term in the same sentence">
- **Level** (how much the team works, and so how much of your plan or money it
  uses): <light | standard | thorough>. Change it any time with
  `/product-team:level`; what each means is in `docs/team/playbook.md`.
- **Who approves what** (teams only): design <name> · merging <name> · data <name>

Defaults for each profile (the team uses them for anything left blank):

| | solo-nontechnical | product | developer | team |
| --- | --- | --- | --- | --- |
| **language** | plain, no jargon; a term only with its meaning | plain, product terms | technical, terse | as the team writes |
| **show** | what you can do now, screenshots | + the criteria, trade-offs in time and scope | + files, diff summary, commands and their real output | + who decided what, links to the decision log |
| **ask** | rarely, batched, always with a recommended answer | criteria sign-off on standard and full lanes | before new dependencies, architecture or schema changes | per *who approves what* |
| **autonomy on technical choices** | high: decide, record, explain in one line | high | low: propose, they choose | per the team's conventions |
| **level** | standard | standard | standard | standard |

## What needs the owner's approval

**Before work starts:**
- anything touching identity, permissions, money or authority
- anything that could delete or change what a user wrote
- <anything else the owner named>

**Before it is called done:**
- any change a user can see (from screenshots)

Everything else runs without asking.
