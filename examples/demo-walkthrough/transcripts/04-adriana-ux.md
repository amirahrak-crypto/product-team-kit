VERDICT: PASS (from source only: no blocker found, but no screen has been looked at; see BROWSER)
BROWSER: none: reviewed from source only. No browser binary is installed, so no screenshots were taken. Every layout claim is reasoned from the CSS and markup, plus the values roundUpShares() returns. The founder cannot approve the look until real screenshots exist.

SCREENS CHECKED:
- The one screen, switch off, default inputs: populated, at 375 and 320
- Switch on, default inputs: populated (53 / Tip 25.60 · Total 212.00 / "Rounding up adds 3.23 to the tip"), at 375 and 320
- Switch on, already-whole share (100, 4, 20%): "Already whole, so rounding up adds nothing", at 375 and 320
- Switch on, error: People 0, Tip cleared, Bill cleared, at 375 and 320
- Long content: a 7-digit bill; 10 people with a 0.01 bill, switch on
- Dark, loading, empty: not in this product

What holds, from source: the share is still the biggest thing (28px/700 vs 22px h1, 18px inputs); the checkbox label fits one line at 320 (~250 of 272px); the row is a 44px tap target; the off-state card markup is unchanged; errors with the switch on are today's messages.

FINDINGS:
- [worth fixing] With the switch on, "Tip 25.60" already includes the extra; the next line, "Rounding up adds 3.23 to the tip", can be read as 3.23 on top (expecting 215.23). Numbers are right; the order invites a wrong reading.
  Sketch: "Tip 25.60 (incl. 3.23 rounding up) · Total 212.00", or "Includes 3.23 extra tip from rounding up".
  where: switch on, any case with extra > 0
  screenshot: docs/screenshots/2026-12-14-round-up-shares/375-on-default.png (not taken)
- [worth fixing] "Already whole, so rounding up adds nothing" (42 characters) almost certainly wraps at 320 and probably at 375 — the wordiest line for the least important news. Sketch: "No rounding needed".
  where: switch on, already-whole share
  screenshot: docs/screenshots/2026-12-14-round-up-shares/320-on-whole.png (not taken)
- [note] The checkbox label inherits weight 600, like the field labels, so it may read as a fourth field. Weight 400 would separate it. Unconfirmed: nobody has seen it.
- [note] The checkbox uses the browser's default accent colour — the only saturated colour on a warm screen. Option: accent-color: #222.
- [note] Four lines of identical 16px text under the big number; a muted extra line would keep "one glance" (taste; May's call).
- [note] 0.01 ÷ 10 shows 1 each and "adds 9.99 to the tip": true and stated, not misleading; whether to warn is a product call.
- [serious, pre-existing, not caused by this change] Clearing the Tip field shows "tip cannot be negative" — the screen states something false. Suggest a bug task.
- [serious, pre-existing, not caused by this change] "2.5" people silently splits between 2 (parseInt). Suggest a bug task.
- [known, pre-existing] The opening screen doesn't add up: 4 × 52.19 = 208.76, the card says 208.77. Tony already flagged it.

SCREENSHOTS FOR THE FOUNDER (all NOT TAKEN — still needed before approval):
- 375-off-default.png — the opening screen with the new switch, off
- 375-on-default.png — 53 each, the extra line, the ticked checkbox
- 375-on-whole.png — 30 each, the nothing-added line
- 375-on-error.png — People 0 with the switch on
- 320-off-default.png, 320-on-default.png, 320-on-whole.png, 320-on-error.png — the same at 320
(all under docs/screenshots/2026-12-14-round-up-shares/)

NEEDS THE FOUNDER'S APPROVAL: yes — the new switch row and the round-up card (look and wording), from real screenshots, which do not exist yet. This is a source-only PASS; it is not enough for Tony to call the task DONE.

Written: docs/team/user-view.md — first pass of my study, marked as from source only, with a standing coverage list (8 states at 375 and 320).
