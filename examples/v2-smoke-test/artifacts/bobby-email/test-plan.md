# Test plan · "Send everyone their share" · for Mike · Bobby · 2026-12-14

Route A (phone share menu, `mailto:` fallback). No outside service, so the
"connection check" is that the message equals the card and both routes are
reached. Stand-in DOM as in `page.test.mjs`, with `navigator` and the URL
opener stubbed. Spec: `docs/integrations/email/spec.md`.

## Connection check (safe, no secret, nothing sent)
1. Default inputs, round-up off: tap the button with a stub `navigator.share`
   → called once, with `{ title, text }` and **no `url`**; every number in
   `text` is a string the card shows (`52.19`, `22.37`, `208.77`, `4`, `12`).
2. Same, with `navigator.share` absent → the URL opened starts `mailto:?`,
   has only `subject` and `body`, no address.

## The message never says something the card doesn't
3. Round-up on (default inputs): message share `53`, tip `25.60`, total
   `212.00`; no separate "+3.23" amount.
4. Already-whole share (100, 4, 20 %), 10 people with a small bill, a 7-digit
   bill (1234567.89, 3, 15 %): numbers match the card exactly.
5. **Adds up:** for every case, `share × people` equals the total the message
   states, **or** the message says who pays the difference. The default inputs
   fail this today (4 × 52.19 = 208.76 ≠ 208.77) — expected to fail until the
   "default screen does not add up" fix lands. Report it as a blocker, not a
   flaky test.
6. Change an input after the page loaded, then tap: the message has the new
   numbers (built at the tap, not from a stale render).
7. No `NaN`, `undefined`, `Infinity` or `[object` anywhere in title or text.

## Error and edge states
8. Card shows an error (People 0; Bill cleared; Tip `badInput`): the button is
   hidden or disabled, and tapping it (if present) calls nothing.
9. `navigator.share` rejects `AbortError` (person closed the menu): no error
   text on the page, card unchanged, no `mailto:` opened.
10. Rejects `InvalidStateError` (double tap): nothing opened, no error text.
11. Rejects `NotAllowedError`, `TypeError`, `DataError`: falls back to the
    `mailto:` URL once.
12. Two taps before the first promise settles: `share` called once.
13. The page never shows "Sent", "Emailed" or similar after any of the above.

## `mailto:` encoding (RFC 6068)
14. No `+` anywhere in the URL; spaces are `%20`; body line breaks are `%0D%0A`.
15. Decoding `subject` and `body` gives back exactly `title` and `text`
    (round trip), including `·`, `%` and `—`.
16. No `to=`, `cc=`, `bcc=`; total URL under 2,000 characters.

## What stays NOT TESTED without a real phone (add to known-gaps.md)
- That a real phone opens its share menu, that Mail/Gmail/WhatsApp receive the
  text intact, and what happens with no mail account set up. → owner's phone
  check, `owner-steps.md` steps 3–5.
- The share menu exists only on an HTTPS (or `localhost`) page. If the owner
  opens the page over plain `http://` on the Wi-Fi, only the `mailto:`
  fallback is exercised.
