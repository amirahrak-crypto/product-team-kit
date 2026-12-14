# Test plan · "Pay back whoever paid the bill" (PayPal.Me) · for Mike · Bobby · 2026-12-14

No outside call, no key: the "connection check" is that the link is exact,
safe, and only ever points at PayPal. Stand-in DOM as in `page.test.mjs`, with
`navigator`, clipboard and `localStorage` stubbed. Spec:
`docs/integrations/paypal-me/spec.md`.

## Connection check (safe, nothing paid, no secret)
1. Default inputs, round-up off, name `SamRivers` → link is exactly
   `https://paypal.me/SamRivers/52.19`; the amount equals the card's share text.
2. Round-up on → `https://paypal.me/SamRivers/53`.
3. If a currency is chosen: `…/52.19EUR` (code upper-case, from the allowlist only).

## Adds up (North Star)
4. `payerPart` in integer cents: share × (people − 1) + payer part = total, for
   default inputs (52.19 × 3 + 52.20 = 208.77), 90.01/3/0 %, 100/4/20 %,
   1234567.89/3/15 %, 10 people with a small bill, people = 1 (no link: nobody
   to pay back — May decides the copy).
5. If the "add-up" fix is not in, the card **shows** the payer's part whenever
   it differs from the share. Missing that line = blocker.

## Name parsing (the money-to-a-stranger risk)
6. Accepted → `SamRivers`: `SamRivers`, ` samrivers `, `paypal.me/SamRivers`,
   `https://paypal.me/SamRivers/`, `https://www.paypal.me/SamRivers`.
7. Refused (null, no link built): empty, 21 characters, `Sam Rivers`,
   `sam-rivers`, `sám`, `SamRivers/52`, `paypa1.me/SamRivers`,
   `https://evil.example/paypal.me/SamRivers`, `javascript:alert(1)`,
   `https://paypal.me.evil.example/SamRivers`, `//paypal.me/SamRivers@evil.example`.
8. The built URL always starts with exactly `https://paypal.me/` and parses
   (`new URL`) with host `paypal.me`; for every case in 7, nothing is built.

## Never wrong, never stale, never claims
9. Change an input after load, then tap "Send to the table": the text has the
   new amount.
10. No `NaN`, `undefined`, `Infinity`, `[object`, `,` as decimal, or currency
    sign in the link.
11. Card error (People 0, Bill cleared, Tip `badInput`): no "Get paid back",
    no link, no share call.
12. The page never shows "Paid", "Received", "Everyone has paid" in any state.
13. The link element has `rel` containing `noopener` and `noreferrer`.
14. No card/number/cvc input exists anywhere; no script from a PayPal domain is
    loaded.

## Sharing and storage
15. `navigator.share` called once from the tap with `{ title, text }`, no `url`;
    `text` contains the full link. `AbortError`/`InvalidStateError` → nothing;
    others → copy fallback once. Absent → copy fallback, "Copied" shown.
16. Saved name (if the owner agreed): written only to `localStorage`
    key `tipsplit.paypalme`; "Forget" removes it; reload starts empty after
    Forget. No other storage, no network call (`fetch`/`XMLHttpRequest` stubs
    never called).

## Planted wrong fixes (should each turn a test red)
- amount from `perPerson.toFixed(1)`; host built from the input; regex without
  `^…$`; parser that accepts any host ending in `paypal.me`; a "Paid ✓" label.

## NOT TESTED without a real phone (add to known-gaps.md)
- That PayPal accepts cents in the path and which currency it shows → owner
  steps 5–6. **Blocks done.**
- That a friend can pay by card in PayPal from the link → optional owner step 7.
- Real share menus and clipboard on iPhone/Android.
