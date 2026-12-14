# Build spec · "Send everyone their share" · Bobby · 2026-12-14

> For Christopher. The owner's request, verbatim:
> "After we split the bill, I want a button that emails everyone their share."
>
> Design dry run: there is no plan file. Tony's plan, when it exists, outranks
> anything here about lane, criteria and approval. May writes the real copy and
> the look; the wording below is a working draft for her, not final.

## What the request runs into (read first)

1. **The app does not know who "everyone" is.** It has no names and no email
   addresses, only a head count. Someone has to supply 2–10 addresses.
2. **Everyone's share is the same number.** It is an equal split, so one message
   to the whole table carries everyone's share. No per-person email is needed.
3. **The app has no server and no web address.** It is one static page
   (`index.html` + `split.js`, no build, no dependencies, environment
   "development: this folder"). Sending email *from the app* needs a secret key,
   and a secret cannot live in a page anyone can open. So that route means a new
   server, a hosting account, a domain name the owner buys and a mail-service
   account. That is a different, much bigger product.
4. **A sent email cannot be corrected.** Today's opening screen says "Each person
   pays 52.19 · Total 208.77", and 4 × 52.19 = 208.76. On screen that is a
   known bug; in four friends' inboxes it is permanent, and it breaks the North
   Star ("It must never show a number that doesn't add up"). **Dependency:** the
   "default screen does not add up" fix should land first, or the message must
   say who pays the extra cent (see *Needs a decision*).

## Path

**Recommended (A): the phone's own share menu, with a pre-written email as the
fallback. No outside service.**

| path (in the order I check them) | verdict |
| --- | --- |
| existing connector (MCP server, plugin) | Not applicable: connectors act for the team, not for a diner's phone at a restaurant table. |
| official SDK/API | **Yes, the browser's own:** the Web Share API (`navigator.share`) opens the phone's share menu (Mail, Messages, WhatsApp…); a `mailto:` link opens the mail app with the message written. No key, no account, no cost. |
| no-code (Zapier/Make/n8n) | No: a webhook URL in a public page can be called by anyone to email anyone (a spam relay), and it still needs the owner's paid account. |

Why A fits the North Star better than the literal request: at the end of dinner
nobody wants to type four email addresses into a phone. With A the person
picks friends from their own contacts (or the group chat they already have),
and the message comes from them, so it is not flagged as spam.

**Not recommended (B): the app sends the emails itself** through an email API
(Resend checked as the example). Summary at the end of this file; full owner
script only if the owner picks it.

## How A works

1. Under the result card, one button (May names it; draft: **"Send everyone
   their share"**). It appears only when the card shows a share, never with an
   error.
2. Tap:
   - if `navigator.share` exists → call `navigator.share({ title, text })`
     **directly inside the click handler** (it needs a fresh tap; MDN:
     "transient activation"), with **no `url`** (the page has no public address
     to share, and a local/IP address would be meaningless to friends).
   - else → open `mailto:?subject=…&body=…` (no address: the person picks
     recipients in their mail app, from their contacts).
3. The person chooses who gets it and presses Send in their own app. **The
   product never sees, stores or sends an address.**

## Where the code goes

- **One module, `share.js`**, the only place that talks to the share menu or
  builds a `mailto:` link, so the route can be swapped later (e.g. for B) in
  one file.
  - `shareMessage(result, inputs)` — **pure**, returns `{ title, text }` built
    only from the numbers `split()` / `roundUpShares()` returned. No arithmetic
    of its own: every number in the message is the same value the card shows,
    formatted the same way (`toFixed(2)`, or `toFixed(0)` for a rounded share).
    *Why pure:* Mike can prove the message adds up exactly as he proves the card.
  - `mailtoHref({ title, text })` — pure; returns the `mailto:` string.
  - `sendShare(message, nav = navigator, openUrl)` — the only impure part; the
    navigator and the URL opener are passed in so the tests can stub them.
- `index.html` keeps rendering the card; it adds the button, hides it with the
  error card, and on click passes the **current** result (recomputed at the
  tap, never a stale copy from an earlier render) to `share.js`.

## Draft message (May owns the final copy)

Plain text, no HTML, no tracking, no link, no currency sign (the app shows
none; adding one is May's and the owner's call).

```
Subject / title: Our bill: 52.19 each
Body:
Bill 186.40 + 12% tip 22.37 = 208.77
Split between 4: 52.19 each
— sent from Tip Split
```

With round-up on, the share line uses the whole number and the tip line the
already-increased tip (`roundUpShares().tip`, which **includes** the extra).
Do not write "+ 3.23 extra" as a separate amount: Adriana already found that
readers take it as on top of the tip (user-view.md).

## Rules (each one is checkable)

**`mailto:` (RFC 6068):**
- Encode every value with `encodeURIComponent`, then make sure the result has
  spaces as `%20`, **never `+`** (a `+` stays a plus sign in many mail apps).
- Line breaks in the body as `%0D%0A`.
- Only `subject` and `body` fields. No `to`, `cc`, `bcc`: the person chooses.
- Keep the body short (the RFC says `body` is for short text; very long links
  get cut by some apps). The message above is under 200 characters.
- Open it with `location.href = href` from the click. Do not open a new window.

**`navigator.share` (MDN, last modified 2026-07-16):**
- Call it **only** from the button's click handler, nothing awaited before it.
- Needs a secure page (HTTPS, or `localhost`). Over plain `http://` to an IP
  address the function is missing, and the fallback must take over.
- Handle the rejection by name:
  | error | means | do |
  | --- | --- | --- |
  | `AbortError` | the person closed the menu (or no apps) | nothing. No error text. |
  | `InvalidStateError` | a share menu is already open (double tap) | nothing |
  | `NotAllowedError` | blocked (no fresh tap, policy) | fall back to `mailto:` |
  | `TypeError`, `DataError` | the data was refused / the app failed to start | fall back to `mailto:` |
- Do not use `files` (not needed; support varies).
- Disable the button while a share is open; re-enable when the promise settles.

**Never claim success.** Neither route tells us whether a message was sent.
The page must never say "Sent", "Emailed" or "Everyone has been told".

**Secrets:** none. No key, no `.env` entry, no `.env.example` change.
(`.env` is already in `.gitignore`.)

**Privacy:** nothing leaves the product to any outside service. The message
text (the numbers on the card, the head count, the tip %) goes to the app the
person picks on their own phone; recipients are chosen there. No names, no
addresses, no analytics.

## Failure states (for May and Adriana)

| state | what the user sees |
| --- | --- |
| card shows an error | the button is hidden (or disabled, May decides): there is no share to send |
| share menu open | the phone's own menu over our page (not ours to style) |
| person closes the menu | the page exactly as before. No message. |
| no share menu (desktop Firefox, plain-http address) | the mail app opens with the message written and an empty To line |
| no mail app set up on the phone | the phone's own notice, or nothing visible. **We cannot detect this.** May: consider a quiet "Copy message" next to the button as the always-works route (copy to clipboard, then a short "Copied" line). Optional; owner's call. |
| double tap | one menu opens; the second tap does nothing |
| numbers change after tapping | not possible to send a stale share: the message is built at the tap |

## Connection check (for Mike)

There is no outside service, so "the connection" is: the message carries
exactly the card's numbers, and both routes are reached. Covered in
`docs/integrations/email/test-plan.md`. The only thing a stand-in DOM cannot
prove is that a real phone opens its menu or mail app; that is the owner's
phone check (`owner-steps.md`).

## Out of scope

Per-person amounts (uneven splits), names, an address book inside the app,
saving addresses, reminders, payment links (anything that moves money).

---

## If the owner picks B instead (the app sends the emails itself)

Not to be built from this section: it records what B costs so the choice is
informed. If chosen, Bobby re-reads the docs and writes B's full spec and owner
script.

- **New pieces:** a hosted HTTPS site with a server function (the app has no
  hosting today), an email-service account (Resend as the example), and **a
  domain name the owner owns**: Resend sends to other people only from a
  verified domain ("resend.dev … can only send to the email address associated
  with your Resend account"). The owner adds DNS records (SPF, DKIM; DMARC
  advised); verification "often" ~15 minutes, up to 72 hours.
- **Money:** Resend free plan 3,000 emails/month, **100/day**, each recipient
  counted separately (10 dinners of 10 people fills a day). Pro $20/month for
  50,000. Plus the domain's yearly fee (varies by name and registrar, not
  checked) and possibly hosting.
- **The app must collect and type every friend's email address,** and those
  addresses go to the email service (a third party) — data the product never
  touches under A. That is "users' data": the full lane, with the owner's
  approval before work.
- **Abuse:** a public "email anyone" endpoint is a spam relay. It needs rate
  limits per device, a cap on recipients (≤ 10), the server recomputing the
  numbers itself (never trusting amounts sent by the page), and probably a
  human check. Spam complaints damage the owner's domain.
- **Build rules if chosen:** key in `RESEND_API_KEY` (name only in
  `.env.example`), server-side only; one `Idempotency-Key` per tap so a retried
  request does not email the table twice (Resend keeps keys 24 h; `409` on
  reuse with a different payload); retries only on timeouts, 429 and 5xx, with
  backoff; ≤ 10 requests/second per team; batch endpoint for up to 100 emails
  per call; a timeout on every call.

## Docs read · 2026-12-14

- MDN, `Navigator.share()` (last modified 2026-07-16): https://developer.mozilla.org/en-US/docs/Web/API/Navigator/share
- Can I use, `navigator.share`: https://caniuse.com/mdn-api_navigator_share (Safari iOS 12.2+, Chrome Android, Samsung Internet, Firefox Android; desktop Firefox off by default)
- RFC 6068, the `mailto` URI scheme: https://datatracker.ietf.org/doc/rfc6068
- Resend pricing: https://resend.com/pricing · sending limits: https://resend.com/docs/knowledge-base/resend-sending-limits · test domain: https://resend.com/docs/knowledge-base/403-error-resend-dev-domain · domains: https://resend.com/docs/dashboard/domains/add-a-domain · idempotency keys: https://resend.com/docs/dashboard/emails/idempotency-keys
