# 0005 · Two dials: lanes for risk, levels for spend, with a floor

- Status: accepted (v2.2; "standard lane" renamed "normal lane" in v2.4)

## Context

Owners want to control cost. Risk and cost are different things: a one-line
change to a payment is cheap and dangerous; a large new screen is expensive
and safe. One dial would force a bad trade in one of those cases. The lane
and the level also shared the word "standard", which confused both.

## Decision

- **Lanes** (direct, quick, normal, full) set the process. Tony picks one per
  task from the risk.
- **Levels** (light, standard, thorough) set effort and model. The owner picks
  one per project or per task with `level`.
- **Floor:** in a sensitive area (sign-in, permissions, money, users' data),
  checks never go below the standard level's depth and model, whatever the
  owner chose, and the plan says so. No level removes tests, the independent
  check, the criteria or the owner's approvals.

## Consequences

- An owner can save money without making the team unsafe.
- The plan shows both dials, so the cost of a task is explained, not hidden.

## Alternatives considered

- **One "quality" dial.** Couples cost to risk.
- **Let the owner turn off checks.** Cheapest, and exactly how products break
  in front of users.
