# Evals

Small cases that check the team's skills fire on the words owners really use,
in English and Hebrew, and that the first-run and connect answers stay short
and gentle. Two cases check that a security question or review request reaches
`security`, and that the answer never asks for a key. One case checks that nothing fires on an unrelated question.

Run from the plugin folder (needs Claude Code 2.1.269 or later and a signed-in
account; each case runs with and without the plugin and reports the difference):

```bash
cd plugins/product-team
claude plugin eval .
```

Results go to `evals/results/`, which git ignores.
