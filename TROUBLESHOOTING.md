# Troubleshooting

Short fixes for the problems people hit most. [עברית למטה](#עברית)

## Installing

- **"Plugin not found" when installing.** Add the marketplace first, or use the
  one-step form: `claude plugin install product-team --marketplace amirahrak-crypto/product-team-kit`.
  The marketplace is called `product-team-kit`; the plugin is `product-team`.
- **Git asks for an SSH key or "Permission denied (publickey)".** The repository
  is public, so HTTPS is enough: set `CLAUDE_CODE_PLUGIN_PREFER_HTTPS=1` and add
  the marketplace again.
- **Behind a company proxy or allowlist.** Your admin may block outside
  marketplaces. Ask them to allow `github.com/amirahrak-crypto/product-team-kit`,
  or run the plugin from a copy: `claude --plugin-dir ./plugins/product-team`.

## After installing

- **The `/product-team:` commands don't appear.** Run `/reload-plugins`, or
  restart Claude Code. Check `claude plugin list` shows `product-team` as enabled.
- **I don't know where to begin.** Type `/product-team:start`, or ask "how do I
  start with the product team?".
- **"The team is not set up here."** Run `/product-team:kickoff` in the project's
  folder. It writes `PRODUCT.md` and `docs/team/`, and never overwrites a file.
- **Checkpoints fail: "not a git repository".** Checkpoints need git. Run
  `git init` in the project folder (the team offers it, but never runs it
  unasked).
- **The team speaks the wrong language, or asks too much or too little.** Run
  `/product-team:kickoff` again: it changes only *Working with the owner* in
  `PRODUCT.md`, after showing you the change. Or edit that section yourself.
- **It's using too much of my plan.** `/product-team:level light`. `/usage`
  shows the exact figure.

## Updating

- **An update didn't arrive.** Run `claude plugin marketplace update product-team-kit`,
  then `claude plugin update product-team@product-team-kit`, and restart Claude
  Code. `claude plugin list` shows the installed version.
- **I want updates to come by themselves.** Outside marketplaces don't
  auto-update by default. Turn it on in `/plugin` › Marketplaces ›
  product-team-kit.
- **My project's playbook didn't change after an update.** On purpose: kickoff
  copied it into `docs/team/playbook.md`, and the project's copy wins, so your
  edits are kept. To take the new one, compare it with
  `plugins/product-team/templates/playbook.md` and copy what you want.

## In other apps

- **Claude chat says it can't call the agents.** Chat runs skills but not plugin
  agents. The team works in solo mode: one assistant plays each role, and the
  report says the checks weren't independent. For independent checks, use
  Claude Code or Cowork.
- **Codex or VS Code doesn't see the skills.** They read `.agents/skills/` in
  the project. Copy `skills`, `agents`, `templates` and `scripts` into `.agents/`
  as in the README, then restart the app.

## Removing

`claude plugin uninstall product-team@product-team-kit`, then
`claude plugin marketplace remove product-team-kit`. Your project's files
(`PRODUCT.md`, `docs/team/`, checkpoint tags) stay; delete them yourself if you
want them gone.

Still stuck? Open an issue at
https://github.com/amirahrak-crypto/product-team-kit/issues.

---

<div dir="rtl">

## עברית

- **הפקודות לא מופיעות:** מקלידים `/reload-plugins` או מפעילים מחדש את Claude Code.
- **לא יודעים מאיפה להתחיל:** `/product-team:start`, או פשוט לשאול "איך מתחילים עם צוות המוצר?".
- **"הצוות לא מוקם כאן":** מריצים `/product-team:kickoff` בתיקיית הפרויקט. הוא לא דורס אף קובץ.
- **נקודות חזרה לא עובדות:** הן צריכות git. מריצים `git init` בתיקיית הפרויקט.
- **הגיט מבקש מפתח SSH:** מגדירים `CLAUDE_CODE_PLUGIN_PREFER_HTTPS=1` ומוסיפים שוב את ה־marketplace.
- **עדכון לא הגיע:** `claude plugin marketplace update product-team-kit`, אחר כך `claude plugin update product-team@product-team-kit`, ומפעילים מחדש.
- **רוצים עדכונים אוטומטיים:** ב־`/plugin`, תחת Marketplaces, בוחרים product-team-kit ומדליקים עדכון אוטומטי.
- **זה צורך יותר מדי:** `/product-team:level light`. הנתון המדויק ב־`/usage`.
- **בצ'אט של Claude אין סוכנים:** הצ'אט לא מריץ סוכנים של תוסף, אז עוזר אחד משחק כל תפקיד בתורו, והדוח אומר שהבדיקות לא היו עצמאיות. לבדיקות עצמאיות עובדים ב־Claude Code או ב־Cowork.
- **הסרה:** `claude plugin uninstall product-team@product-team-kit`. הקבצים בפרויקט נשארים.

</div>
