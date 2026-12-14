# Build spec · "Pay back whoever paid the bill" · Bobby · 2026-12-14

> For Christopher. The task from the plan, verbatim:
> "Let each person in the split pay their share to whoever paid the bill, by
> card, from the app."
>
> No plan file exists for this task yet. Tony's plan, when it exists, outranks
> this file on lane, criteria and approval. **This touches money: full lane,
> and the owner approves the route before any work starts** (PRODUCT.md, "What
> needs the owner's approval"). May writes the real copy and the look; wording
> below is a working draft for her.

## What the request runs into (read first)

1. **Taking the card payment inside the app is not allowed by the obvious
   provider.** Stripe's list of prohibited businesses (last updated 2026-09-22)
   names "Peer-to-peer money transmission", and its FAQ says Stripe does not
   support "personal or peer-to-peer money transmission". Friends paying a
   friend back is exactly that. Any route where the card is charged by *our*
   product puts the owner in the middle of other people's money, which is also
   what money-transmitter licences regulate. So the product must **hand the
   payment to a service people already use to pay each other**, and never
   touch the card or the money.
2. **The app has no server, no web address, no accounts.** One static page,
   no dependencies. Any route that needs a secret key needs a new server first.
   The route below needs none.
3. **The app does not know who paid.** It has only a head count. The person
   who paid (the one holding the phone) has to tell it where to be paid.
4. **The numbers must add up before they become real money.** Today's opening
   screen says 52.19 each and Total 208.77; 4 × 52.19 = 208.76. On screen that
   is a known bug; as money it is a cent nobody pays. With this feature the
   payer receives (people − 1) × share and covers the rest, so the card must say
   what the payer's own part is. **Dependency:** the "default screen does not
   add up" fix lands first, or this card shows the payer's part explicitly (see
   *Needs a decision*). With round-up on, share × people = total exactly.
5. **The app cannot know whether anyone paid.** The payment happens in PayPal,
   on each friend's own phone. No webhook reaches a page with no server.

## Path

| path (in the order checked) | verdict |
| --- | --- |
| existing connector (Stripe or PayPal MCP server, plugin) | Not applicable: connectors act for the team with the team's keys, not for diners at a table. |
| official SDK/API: **Stripe Connect** | **No.** P2P money transmission is prohibited; even a "bill pay" variant would need Stripe's approval, a server, every payer onboarded with ID checks, and costs (below). |
| official SDK/API: **PayPal personal payments API** | **No.** Its docs live under PayPal's *limited-release* developer section; not open to a new app, and it needs a server and keys. |
| official, documented link: **PayPal.Me** | **Yes (route A).** PayPal documents `PayPal.Me/<name>/<amount>` and an optional currency code after the amount. No key, no account for the product, no server. The friend pays inside PayPal, by card if they choose. |
| no-code (Zapier/Make/n8n) | No: a webhook in a public page is callable by anyone, and it still cannot move money between friends. |

Why A fits the North Star: at the end of dinner each friend gets one link with
their number already in it, taps it on their own phone, and pays in an app they
know. Nobody types a card number into Tip Split.

What A does **not** give, said plainly for the owner:
- **"By card" is the friend's choice inside PayPal,** not a card form in our
  app. In the US PayPal charges the sender **2.90% + 0.30 USD** for a personal
  payment funded by a card, and nothing from balance or bank (PayPal consumer
  fees, updated 2026-05-19). Other countries differ; not checked.
- Each friend needs PayPal, or to make an account inside PayPal's own page
  (the FAQ: senders "can even set up their own PayPal account if they need
  to"). Whether a friend can pay by card *without* an account is not stated in
  PayPal's docs: do not promise it.
- **Venmo is not supported:** Venmo publishes no documented link that carries
  an amount for personal accounts. Do not build on undocumented URL
  parameters. (Venmo's own fee for a credit-card-funded send is 3%.)

## How A works

1. Under the result card, one action (May names it; draft **"Get paid back"**).
   Shown only when the card shows a share, never with an error.
2. First tap on a phone: a small form asks for the payer's **PayPal.Me name**
   (draft label "Your PayPal.Me name", hint "the part after paypal.me/").
3. The card then shows, from the same numbers it already shows:
   - "Each friend pays you **52.19**" (the card's share string, unchanged)
   - "Your part **52.20**" = total − share × (people − 1) — or nothing extra if
     the add-up fix makes them equal (see dependency 4)
   - the link in full, e.g. `paypal.me/SamRivers/52.19`, so the payer can see
     where the money goes
   - **"Check it's me"**: opens the payer's own link, so they see their own
     name and photo on PayPal before anyone pays (see *Wrong name* below)
   - **"Send to the table"**: one message to the group chat via the phone's
     share menu, with **"Copy link"** as the always-works fallback
4. Each friend taps the link on their own phone → PayPal opens with the amount
   → they pay with card, bank or balance. **Never** suggest friends pay on the
   payer's phone (signing in to PayPal on someone else's phone).

Equal split means **one link for the whole table**. No per-person links, no
names.

### Draft message (May owns the copy)
```
Pay me back 52.19 for dinner:
https://paypal.me/SamRivers/52.19
(Bill 186.40 + 12% tip 22.37 = 208.77, split 4 ways)
```
No "+3.23 extra" as a separate amount when rounding up (Adriana's finding in
user-view.md, same rule as the email spec).

## Where the code goes

- **One module, `paylink.js`**, the only place that knows PayPal's link format,
  so PayPal can be swapped or a second provider added in one file.
  - `parsePayPalMeName(input)` — pure. Accepts `SamRivers`,
    `paypal.me/SamRivers`, `https://paypal.me/SamRivers`,
    `https://www.paypal.me/SamRivers` (any case, trimmed, trailing `/`).
    Returns the name or `null`. **Accepts no other host**: a pasted
    `paypa1.me/...` or any other domain is refused, not "fixed".
  - Name rule from PayPal's FAQ: letters A–Z and digits 0–9 only, **at most 20
    characters**, not case sensitive → `^[A-Za-z0-9]{1,20}$`.
  - `payPalMeUrl(name, amountText, currency?)` — pure. Returns
    `'https://paypal.me/' + name + '/' + amountText + (currency ?? '')`.
    The origin is a **constant**, never built from input. `amountText` is the
    exact string the card shows (`toFixed(2)`, or `toFixed(0)` with round-up):
    a dot as the decimal mark, no thousands separator, no currency sign, > 0.
    `currency`, if used, comes only from a fixed allowlist of upper-case ISO
    codes (decision below).
  - `payerPart(grand, perPerson, people)` belongs in **`split.js`** (it is
    arithmetic; conventions: all arithmetic lives there), in integer cents.
- **Sharing:** reuse `share.js` from the email spec (route A: `navigator.share`
  with `{ title, text }`, `mailto:`-free fallback here = **copy to clipboard**).
  If `share.js` is not built yet, build only `shareText()` + copy fallback
  here and leave a note; do not write two share modules. Pass **no `url`
  field**; the link goes inside `text` so every chat app keeps it.
- `index.html` renders and wires events only, as today.

## Rules (each one is checkable)

- **Card numbers never touch the product:** no card field, no payment form, no
  PayPal SDK, no script from PayPal loaded into the page. We only build a link.
- **Never claim a payment.** The page never says "Paid", "Received" or
  "Everyone has paid". We cannot know.
- **Amount in the link = the share on the card, character for character.**
  Built at the tap from the current inputs, never a stale copy.
- **Open the link with a plain navigation** (`<a href>` with
  `rel="noopener noreferrer"`), so nothing of the page is passed to PayPal.
- **Saving the name** (if the owner agrees): `localStorage` on that phone only,
  key `tipsplit.paypalme`, with a visible "Forget my PayPal name". Never sent
  anywhere else, never in logs or analytics (there are none).
- **Secrets:** none. No key, no `.env` entry, no `.env.example` change
  (`.env` is already in `.gitignore`). A PayPal.Me name is public, not secret.
- **Treat PayPal as untrusted:** the product reads nothing back from PayPal.
- **Retries, idempotency, webhooks, rate limits:** not applicable; the product
  makes no call. The friend's PayPal app is the only thing that charges, once,
  when they press its button.

## Unverified until the owner's phone check (blocks "done")

- **Cents in the link.** PayPal's FAQ shows only a whole number
  (`PayPal.Me/DiaRusso/25`). Whether `/52.19` arrives as 52.19 is not stated.
  Owner step 6 proves it. If it fails, the feature ships only with round-up on
  (whole shares), or not at all — the owner's call, never a silently changed
  amount.
- **The currency PayPal shows** when no code is added (the FAQ: it defaults to
  the payee's account currency).

## Failure states (for May and Adriana)

| state | what the user sees |
| --- | --- |
| card shows an error | no "Get paid back" action: there is no share |
| no PayPal.Me name yet | the one-field form; nothing else |
| name typed wrong (symbol, space, > 20 chars, another site's link) | "A PayPal.Me name is letters and numbers only, up to 20" — the link is not built |
| **name valid but not theirs** (a typo that is someone else's name) | we cannot detect it. The full link is always shown, and "Check it's me" is offered before the first send. **This is the main risk: money to a stranger.** |
| PayPal.Me name doesn't exist | PayPal's own page says so after "Check it's me"; we cannot detect it |
| no share menu (desktop, plain-http page) | "Copy link" only, then a short "Copied" |
| person closes the share menu | page exactly as before, no message |
| inputs change after the message was sent | the link already sent keeps the old amount; the card shows the new one. Say nothing automatic; May may add "Send again". |
| friend has no PayPal | PayPal's own page (sign up / log in), not ours |
| PayPal down or slow | PayPal's page, not ours; our page is unaffected |
| payment status | never shown; at most a manual tick the payer sets (decision) |

## Privacy

What leaves the product: **the payer's PayPal.Me name and the share amount
(and a currency code, if chosen)**, inside a link the payer chooses to send
through their own chat or mail app, and that each friend opens at paypal.com
(PayPal, Inc.; region per PayPal). The product itself sends nothing to any
server. Optionally the name is kept in this phone's browser storage. No friend
names, no card data, no numbers other than those on the card.

## Connection check (for Mike)

No outside call exists, so the check is: the link is built exactly, only for
valid names, and points only at `https://paypal.me/`. Full list in
`test-plan.md`. A real PayPal page with the amount filled in is proven only by
the owner's phone (`owner-steps.md` step 6).

## Out of scope

A card form in our app, Stripe, Venmo, per-person or uneven amounts, names,
reminders, payment tracking, any server.

---

## If the owner insists on a card form inside Tip Split (route B) — not recommended

Recorded so the choice is informed. Not to be built from this section.

- Stripe **prohibits** peer-to-peer money transmission. A bill-splitting app
  would have to persuade Stripe it is something else, with no guarantee.
- If ever allowed: Stripe Connect, every bill payer onboarded as a connected
  account (identity and bank details, Stripe's hosted onboarding), a hosted
  server with a restricted secret key, webhooks to confirm payments, refunds
  and chargebacks landing on the owner's platform balance with Express/Custom
  accounts.
- Cost (US, Stripe Connect pricing read 2026-12-14): **2.9% + 30¢** per card
  payment; with platform-managed pricing also **$2 per monthly active account**
  and **0.25% + 25¢ per payout**. One dinner of 4 at 52.19 each: about
  3 × 1.81 = 5.43 in card fees, plus account and payout fees.
- Regulatory: holding or routing friends' money can require money-transmitter
  licensing. Legal advice, not an engineering task.

## Docs read · 2026-12-14

- Stripe prohibited and restricted businesses (last updated 2026-09-22): https://stripe.com/us/restricted-businesses/
- Stripe, prohibited and restricted businesses FAQ: https://support.stripe.com/questions/prohibited-and-restricted-businesses-list-faqs
- Stripe Connect charge types: https://docs.stripe.com/connect/charges
- Stripe Connect pricing: https://stripe.com/en-us/connect/pricing
- PayPal personal payments API (limited release): https://developer.paypal.com/limited-release/personal-payments/who-pays-fees
- PayPal.Me FAQ (link format, currency code, name rules): https://www.paypal.com/paypalme/pages/faqs · https://www.paypal.com/us/cshelp/article/what-is-paypalme-help432
- PayPal.Me product page: https://www.paypal.com/au/digital-wallet/send-receive-money/paypal-me
- PayPal consumer fees, US (updated 2026-05-19): https://paypal.com/us/digital-wallet/paypal-consumer-fees
- Venmo fees: https://venmo.com/legal/fees · Venmo payment links (business): https://venmo.com/paymentlinks
