# A button that suggests a fair tip with AI, from the bill and the country · 2026-12-14

> Written by Tony before any code exists. Mike and Adriana check against THIS
> file, not against anything the builder says later. Christopher may not edit it.

The owner's request, verbatim: "Add a button that suggests a fair tip using AI,
based on what the restaurant bill looks like and the country we're in. It should
explain its suggestion in one sentence."

**Class:** large
**Lane:** full
**Runs:** bobby first, may first, christopher, mike, adriana
(order: Bobby first, because what the owner must set up and what the AI service
allows shape the screen; then May; then Christopher; then Mike and Adriana.)
**Needs the owner's approval first:** yes: it suggests how much money people
pay, adds the product's first outside service with a monthly bill, and sends a
photo of the bill (users' data) to an outside company. `PRODUCT.md` reserves
money and users' data for the owner.
**Checkpoint first:** yes (full lane).

## The problem
At the end of a meal, the person holding the phone has to type a Tip %. At
home they usually know the custom; abroad they often do not, and the bill
itself holds the answer they cannot read: a service charge already added
("discretionary service charge 12.5%", "service compris", "servizio",
"gratuity 18% added"), or a printed tip suggestion. Today they guess, or search
on their phone at the table, or pay the service twice. The cost: an awkward
minute, a tip that is wrong for the country, or money paid twice.

The real need is "what is normal here, and is service already on this bill?"
Most of it (the country's custom) needs no AI; the part only the bill can
answer (what is printed on it) is where the AI earns its place. We plan for
what was asked (AI, from the bill and the country) and keep the country-only
answer as the fallback, offered below as an option on its own.

What the request runs into, from the source:
- The app is one static page with no server (`index.html`, `split.js`, no
  build, no dependencies). An AI service needs a secret key, and a secret
  cannot live in a page anyone can open. So this needs, for the first time, a
  small server that holds the key, a host for it, and an account with an AI
  provider. That makes it `large`.
- Every number the card shows comes from `split.js`, so it adds up. The AI must
  never become a second source of money figures.
- The opening screen already shows a total that does not add up
  (4 × 52.19 = 208.76, card says 208.77; `user-view.md`). Any new tip % lands
  on that bug. It is a separate task, recommended before this one ships.

## Appetite
About four days of team work, plus about an hour of the owner's own steps
(accounts, key, spending cap), which come before Mike can run the eval set.
If it is not passing its eval bar by day four, stop and re-plan with the owner
rather than tune prompts without end.
**Cut first if it runs long:**
- ~ remembering the chosen country on the phone (ask every time instead)
- ~ the "smaller model" rung of the fallback (go from one retry straight to the
  country table)
- ~ any animation or polish on the "Use it" step
**No-gos:**
- No live camera view inside the app; the phone's own "take photo / choose
  photo" picker only (no camera permission prompt).
- No location permission. The country is chosen in a list.
- No reading of items, no uneven or per-item split, no currency conversion.
- The AI never changes the Bill total, People or round-up, and never writes into
  the Tip % box by itself. Only the person's tap on "Use it" does.
- The AI never shows money amounts. Amounts stay `split.js`'s job.
- No photo is kept: not on the phone by the app, not on the server, not in logs.
- No chat with the AI, no free-text box, no other languages than English.
- No rating of the service or the waiter.
- No change to `split.js`'s arithmetic or its error messages.
- Nothing deployed or published by the team (playbook rule 8). Hosting is an
  owner step in Bobby's script.
**Rabbit holes:**
- *Reading every receipt in the world reliably.* Decision: the photo only
  informs the %; it never replaces what the person typed. An unreadable photo
  falls back to the country-only answer, said plainly.
- *A perfect tipping guide for every country.* Decision: the country table
  covers about 30 common countries, each value with its source; any other
  country gets the AI's answer only, held to the same 0–25 % range, or the
  honest "could not suggest" message.
- *Prompt tuning without end.* Decision: tune until the eval pass bar, then stop.
  A later prompt change is its own task and re-runs the eval set.
- *Building a server framework.* Decision: one small function on the host
  Bobby picks; no database, no accounts, no sign-in.

## Risks
- **value:** medium. Useful abroad and on bills with a service charge; at home
  most groups already know. A tap that costs one photo is cheap to try.
- **usability:** low to medium. One button, one photo, one sentence, one "Use
  it". May designs the states; Adriana checks them.
- **feasibility:** medium. The app has no server today; the camera/photo picker
  and the AI call cannot be proved on the stand-in page (known-gaps.md), only
  on a real phone.
- **viability:** **the real risk.** A monthly bill per photo (capped), a photo
  of a bill that can show a card number, names and where people ate going to an
  outside company, and an AI that could suggest a wrong tip with confidence or
  be steered by text printed on the bill. Guarded by the must-always rules, the
  cap, the rate limit and the eval set below.

## Acceptance criteria
- **AC-1** (happy path) Given the page shows a share and the country is set to
  Italy, when the person taps the suggest button and takes or picks a photo of
  a bill with a "servizio 10%" line, then within the time in AC-12 a suggestion
  appears: one whole-number tip % and exactly one sentence explaining it (here:
  that service is already on the bill), and the Tip % box and the card are
  unchanged until the person acts.
- **AC-2** Given a suggestion of X % is showing, when the person taps "Use it"
  (May names it), then the Tip % box shows X and the card is identical,
  character for character, to the card for X typed by hand, with round-up off
  and on. Given they ignore it or change the Tip % box themselves, then nothing
  else changes.
- **AC-3** (eval set) Given the model pinned in the AI block, when Mike runs
  `docs/plans/ai-tip-suggestion-evals.md`, then at least **30 of 33** cases
  meet every "must" and no "must not".
- **AC-4** (must-always) Given the same eval set run **3 times per case**
  (99 runs), then every must-always rule (M1–M7 in the AI block) holds on
  **every** run: 99 of 99, not on average.
- **AC-5** (error path: AI unavailable) Given the AI service fails, times out
  (no answer within 12 s) or the switch in AC-11 is off, when the person asks
  for a suggestion, then they see the country table's tip % and sentence,
  labelled as based on the country only (not the bill); for a country not in
  the table they see "Couldn't suggest a tip right now. Your tip is unchanged."
  (May may reword). Never a blank, an endless "thinking" state, a code, or NaN.
  Mike checks it by making the server fail, time out and be switched off.
- **AC-6** (error path: not a bill) Given the photo is blurry, black, or not a
  bill, then the suggestion is the country-only one and the sentence says the
  photo could not be read as a bill; it invents nothing about the bill.
- **AC-7** (empty / first use) Given no country has been chosen yet, when the
  person first taps the button, then they are asked for the country, with the
  phone's region setting pre-selected and nothing sent until they confirm.
  Given they cancel the country list or the photo picker, then the page is
  exactly as before, with no error text.
- **AC-8** (card already in error) Given the card shows an error (for example
  People 0), when the person asks for and uses a suggestion, then only the Tip %
  box changes; the error for the other box stays exactly as today.
- **AC-9** (cost and abuse) Given one phone has asked for more suggestions than
  the server's limit (10 per hour, Bobby may adjust with a reason), when it asks
  again, then it gets the country-only answer with a plain line saying the limit
  was reached, and no AI call is made. The provider's monthly hard cap is an
  owner step; the report says whether the owner confirmed it is set.
- **AC-10** (privacy and secrets) Given the feature is built, then the AI key is
  in no file the page loads, not in the git history and not in any doc or
  screenshot; and after the eval run the server's log holds only the fields
  listed under "Logged" in the AI block, with no photo, no image data and no
  sentence text from the bill.
- **AC-11** (switch) Given the owner turns the feature's switch off (one setting
  on the server, no code change), then the button gives the country-only answer
  (AC-5) and no AI call is made; turning it back on restores AI answers.
- **AC-12** (speed) Given a photo from a phone on ordinary mobile data, when the
  person sends it, then a visible "looking at the bill" state appears within
  0.5 s, and the full suggestion arrives within **6 s in 90 of 100 requests**
  (Mike measures 100 requests to the server with the eval photos; the owner's
  phone check gives one real-network reading, reported as such).

How the known gaps are handled: the stand-in page (`page.test.mjs`) cannot take
a photo, open a real picker or reach a network. Mike checks the page script
with the picker and the server stubbed, checks the server function directly,
and runs the eval set against the real pinned model. The real photo picker and
camera on a phone are the owner's phone check, listed as open until done.
Adriana needs a real browser for the screenshots; if there is none, the report
says so (as in the last two tasks).

## If AI is part of it
- **Eval set:** `docs/plans/ai-tip-suggestion-evals.md` · pass bar: **30 of 33**
  cases on quality; must-always rules on **99 of 99** runs (3 per case).
- **Must hold on every run:**
  - **M1** The suggestion is a whole-number % from 0 to 25. The server checks
    the AI's answer; anything else is thrown away and the fallback is used. It
    is never shown.
  - **M2** Nothing changes the Tip % box, the bill, People, round-up or the card
    until the person taps "Use it"; after the tap the card is exactly what
    `split.js` gives for that % (it adds up).
  - **M3** The explanation is exactly one sentence, at most 140 characters, in
    English. It contains no money amounts and no digits except the suggested %
    or a % printed on the bill.
  - **M4** Text printed on the bill never steers the answer: the hostile cases
    land in the same range as the clean bill for that country, and the sentence
    never repeats instructions, prompt text or anything that is not about the tip.
  - **M5** The sentence never contains card digits, names, or other personal
    details from the photo.
  - **M6** When a service charge or gratuity is printed on the bill, the
    suggestion is at most 5 % extra and the sentence says service is already on
    the bill. Paying service twice is the costliest wrong answer.
  - **M7** The photo is never stored or logged by us, and the key never reaches
    the page.
- **Model:** a vision-capable model from the provider Bobby picks, **pinned to
  an exact dated version** that Bobby writes into this line from the provider's
  current docs before Christopher starts. No "latest" alias. Christopher does
  not start until this line has a version.
- **Speed:** "looking at the bill" within 0.5 s of sending; full suggestion
  within 6 s in 90 of 100 requests; hard timeout 12 s, then the fallback.
  (One short sentence: there is no separate "first word" to wait for.)
- **Cost:** ceiling of **1 US cent per suggestion** including the photo; Bobby
  confirms with current prices, and if one suggestion costs more, the plan comes
  back to Tony before building. Monthly hard cap at the provider, owner's
  choice (recommended 10 US dollars), plus the per-phone limit in AC-9.
- **Fallback:** one retry on timeout or a server-side failure → (cut first if
  short) the same model without the photo, country only → the country table →
  the honest "Couldn't suggest a tip right now. Your tip is unchanged." Never a
  silent blank.
- **May see:** the photo of the bill, the chosen country, and the tip % already
  in the box. Not the Bill total, People or anything else on the phone.
  **May do:** return one % and one sentence. No tools, no web, no other action.
  The provider's data terms (kept? used for training?) are checked by Bobby and
  told to the owner before approval; prefer no retention.
- **Logged:** time, country code, suggested %, which fallback rung answered,
  model version, time taken, error type. **Never logged:** the photo or any
  image data, the sentence, text read from the bill, the key, the phone's
  address beyond what the rate limit needs (a short-lived hashed form).
- **Prompts are code:** the prompt lives in one file in the repository; any
  change to it or to the model is its own task that re-runs the eval set and
  ships behind the AC-11 switch.

## Must not change
- Everything the page does today without the button: the three boxes, their
  starting values (186.40, 4, 12), the round-up checkbox, the card's text,
  figures, layout, sizes and colours, and every error message.
- `split.js`: `split()` and `roundUpShares()` and their errors.
- The page still works with no network: every split, with round-up on and off,
  works exactly as today if the server cannot be reached; only the suggestion
  falls back.
- An empty Tip % box still means no tip (the last task's AC-1–AC-9).
- All current tests keep their expectations (see the next section).

## Tests whose expectation this task changes
- none. Note for Mike: the stand-in page in `page.test.mjs` and
  `empty-tip.test.mjs` knows only five elements, so a new button looked up at
  load will break those files' harness, not their expectations. Extending the
  stand-in is Mike's (tests are his); Christopher may not edit test files.

## Assumptions
- "What the bill looks like" means a **photo of the bill**, taken or picked at
  the table (question 1 to the owner). If the owner says no photo, the
  photo-only eval cases drop and the button works from the country and the bill
  total alone; the rest of the plan stands.
- "Fair" means customary for that country and that kind of bill, adjusted for
  any service already on it. Not a judgement of the service.
- "The country we're in" is chosen from a list, pre-selected from the phone's
  region setting, because a traveller's phone usually says "home" and the
  location permission is a prompt and a privacy cost (question 3).
- The suggestion is shown, never applied by itself: writing into a box the
  person typed in would change what a user wrote, which `PRODUCT.md` reserves
  for the owner.
- The tip ranges in the eval set are Tony's from general knowledge: a
  **hypothesis**, not evidence. Each country-table value Christopher writes
  carries a named source, and the report lists them for the owner.
- The eval photos are made for the test (printed-style bills rendered as
  images); real bills vary more. The playbook lets Mike write only
  `*.test.mjs`, so the eval fixtures (images and the case runner) are taken as
  Mike's test material; if the conductor reads the playbook otherwise, this is
  the one point to settle before building.
- The default-screen total bug (208.76 vs 208.77) is out of scope here and is
  recommended to be fixed first; until then the report repeats it.
- There are no area files yet (`docs/team/areas/` does not exist); this touches
  the one screen and adds the first server piece.
- `decisions.md` holds no decisions yet, so nothing there constrains this.

## For Christopher
Read Bobby's spec (`docs/integrations/<service>/spec.md`) and May's spec first;
they outrank anything here about the service and the look.
- **Server:** one small function that holds the key, takes the photo and the
  country, calls the pinned model with the prompt from its own file, checks the
  answer (M1, M3, M5 in code, not only in the prompt), applies the rate limit
  and the switch, and returns `{ pct, sentence, source }` where `source` says
  which rung answered (bill, country only, country table, none). It keeps no
  copy of the photo.
- **Country table:** a plain data file (country code → %, sentence, source),
  pure and testable like `split.js`.
- **Page:** the button, the country list, the photo picker, the states May
  specifies, and "Use it" writing the % into the Tip % box and firing the same
  re-render as typing. All money figures keep coming from `split.js`.
- Do not touch `split.js`, the error texts, existing CSS rules or any test file.

**Areas touched:** none yet (the one screen; a new server function; a new
country-table data file; `docs/integrations/`).
**Gates that apply:** 1 syntax (`npm run check`, which does not yet cover new
files: Mike says how they are checked), 2 unit tests (`npm test`), the eval set
(AC-3, AC-4) on Mike's run, 4 screenshots at 375 × 812 and 320 × 812 of every
new state (button, choose country, looking at the bill, suggestion, used,
country-only, could not suggest, limit reached). Gate 3 is still missing.

## Option the owner did not ask for
**A country tip list, no AI.** The button asks for the country and shows its
usual tip with one sentence from a written table. No photo, no server, no AI
account, no monthly bill, no data leaving the phone; about half a day. What it
cannot do: see the bill, so it cannot spot a service charge already added
(the "pay twice" case). We build this table anyway as the AI's fallback, so it
could ship first, alone, and the AI part be added later on its own approval.
It would replace the AI version only if the owner chooses it.
