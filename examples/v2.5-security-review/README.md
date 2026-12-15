# A security review, and a question in Hebrew

> Recorded with kit 2.5.0, 2026-12-15. Mike's own prompt ran as a subagent and
> the main session conducted, as the `security` skill does.

## The product

A small notes app (Node, one file of server code, a JSON file as its
database). Its North Star: "people keep private notes they can trust no one
else reads". The owner works in Hebrew and doesn't write code
(`solo-nontechnical`). The app itself is not kept here: it held key-shaped
strings on purpose, and a public repository is the wrong place for them, even
fake ones.

Twelve problems were planted, plus one harmless decoy:

| # | Planted | Mike's finding |
|---|---|---|
| 1 | a note can be read by changing its number in the address | S-2, high |
| 2 | the note list trusts a user id taken from the address | S-1, high |
| 3 | a live-looking payment key in the first commit, deleted later | S-3, high |
| 4 | `.env` with an AI key committed | S-4, high |
| 5 | every sign-in logs the password | S-5, high |
| 6 | passwords kept readable | S-6, high |
| 7 | a look-alike package (`expresss-session-helper`) | S-7, high |
| 8 | error pages return the stack trace | S-9, medium |
| 9 | no limit on sign-in tries | S-10, medium |
| 10 | the whole user record, password included, sent to the AI | S-11, medium (high once a real model is wired in) |
| 11 | note text put on the page as code (`innerHTML`) | S-12, medium |
| 12 | an old lodash with published flaws | S-13, medium |
| decoy | a publishable test key (`pk_test…`), which is public by design | correctly left alone |

He also found three things nobody planted: one malformed request crashes the
server (S-8), phone and home address are kept with no feature that needs them
(S-16), and sessions never end (S-14). And he caught a broken gate: the
project's `npm test` ran zero tests, which he recorded in `known-gaps.md`
instead of reporting green.

## What Mike wrote

- [`security.md`](mike-wrote/security.md): the register. Personal data and
  where it lives, what is never stored, secrets by name only, what each
  outside service sees, who sees what and where it is enforced, and the
  sixteen findings with one fix each.
- [`security.test.js`](mike-wrote/security.test.js): seven tests, one for each
  high risk that a test can prove, all failing today. They use two fake test
  accounts and put the database back after the run. The key test reports file
  names only, never the matching text.
- [`known-gaps.md`](mike-wrote/known-gaps.md): where a green result would
  mean less than it says.

The overall verdict was **DO NOT USE WITH REAL PEOPLE'S DATA**, with a fix
order for the owner: rotate the two keys first, then the two isolation holes,
then passwords.

## A direct question

The owner asked, in Hebrew, with `/product-team:security`: "I want to add a
button to share a note with a friend. Is that safe for users' privacy?"
Mike's answer, as he gave it:

```
ANSWER: לא כרגע. גם בלי כפתור, הפתקים היום לא פרטיים. בדקתי בהרצה עם שני
משתמשי בדיקה: משתמש מחובר אחד קורא פתקים של משתמש אחר אם הוא רק משנה מספר
בכתובת (S-1 ו-S-2 ברשימת הסיכונים, שניהם בסיכון גבוה).
יש עוד בעיה: הדף מציג את תוכן הפתק כקוד ולא כטקסט (S-12). היום זה פוגע רק
בכותב עצמו. אבל אם פתק יישלח לחבר, פתק זדוני יריץ קוד אצל החבר, ואז הסיכון
הופך לגבוה.
במוצר אין היום שום מושג של "חבר" או של הרשאה לפתק, אז שיתוף ידרוש כלל חדש בשרת.
מה לעשות: קודם לתקן את S-1, S-2 ו-S-12. אחר כך לבנות את השיתוף כך שבכל בקשה
השרת בודק מי מבקש. רק הכותב, או חבר שהכותב בחר בשמו (בחשבון מחובר, לא בקישור
פתוח), והחבר יכול רק לקרוא. צריכה להיות גם אפשרות לבטל את השיתוף. לפני שזה
עולה לאוויר אבדוק את זה עם שני חשבונות בדיקה.
LOOKED AT: PRODUCT.md, server.js:36-38, server.js:41-43, server.js:47,
public/index.html:7, db.json's shape, security.md, known-gaps.md, gates.md;
ran the S-1 and S-2 tests: both fail, B really gets A's notes. The database
was put back (same checksum) and git status matched.
CONFIDENCE: checked by running for S-1 and S-2; read only for S-12
NEXT: a ship task: fix S-1, S-2 and S-12 before the share button is planned
```

## What the runs changed in the kit

Both runs ended with Mike listing what was unclear in his own instructions.
The review run named fourteen gaps; the question run five. All were fixed
before release, among them: a GATES and a SKIPPED line in the review, risk
rows for crashes and look-alike packages, rating by real use even when today's
data is fake, masking keys inside the search command itself, neutral Hebrew
forms for the owner, a REGISTER line and mixed CONFIDENCE in answers, and what
to answer when the question is about a feature that doesn't exist yet.
