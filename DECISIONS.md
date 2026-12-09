# Decisions

Source of truth: *Brainstorm & Chill — Final Product, Creative & Technical Brief* (supersedes earlier specs).

## Approved by Rita (from the brief)
- Challenge-first, asynchronous experience; no accounts, no game mechanics.
- New editorial identity inspired by The Pudding; the original dark UI is not kept.
- Cards: option A (Spanish verbatim, English adapted without changing intent, category or HMW links).
- HMWs: English exact, Spanish faithful; not restyled.
- Lightweight abuse prevention: honeypot, validation, 2,000-character limit, `@` rejected, global rate limit in the database, idempotency.
- English default, Spanish selectable. Retention: six months.

## Made during implementation (assumptions)
| Decision | Why | Consequence |
|---|---|---|
| Visual language from the gym floor: chalk background, iron ink, competition-plate colours (red, blue, yellow = challenges 01–03) | Grounds the identity in the subject instead of a generic palette | Yellow needs ink outlines to be visible; colour is never the only signal (numbers and titles too) |
| One plate = one person in every chart | Unit charts keep small numbers honest; 11 of 12 looks like 11 of 12 | No percentages anywhere, deliberately |
| Archivo (condensed for headlines) + Newsreader (reading text), self-hosted via npm | Editorial contrast; no requests to Google Fonts | Two font packages as dependencies |
| Single page: intro → research → challenges → contribution | Reads like an essay; "Go to the challenges" and a skip link allow contributing immediately | Long page on mobile |
| Research uses aggregate counts only, no participant quotes | Privacy, and the brief asks for aggregated findings | Less colour in the story |
| The only motion is the intro plates loading once | The brief asks for restraint | Disabled when reduced motion is on |
| Original category pastels kept on the prompt slips | A link to the original game | The only place those colours appear |
| Draft kept in the browser's session storage | A reload shouldn't lose someone's writing | Disclosed in the privacy notice |
| `SUBMISSIONS_ENABLED` switch, off by default | Nothing can be collected before the privacy details are complete | You must turn it on to launch |
| Rate limit 10/minute and 120/hour, global | Safe without storing IPs | See README, known limitations |
| Card 04 English title "The day from hell" | Keeps the original's irreverence without the swear word | Easy to change in `lib/deck.ts` |

## 9 Dec 2026 — new deck
| Decision | Why | Consequence |
|---|---|---|
| The 10 Good Intentions cards (`lib/good-intentions-deck.ts`) fully replace the 30 original cards in the public version | Approved by Rita | The 30 originals stay in `lib/deck.ts` as historical workshop material, excluded from the future active deck |
| Each card has a fixed id, an internal HMW (consistency / knowledge / autonomy) and ES + EN text | Ideas can be analysed by challenge later | The HMW is never shown to players (`toPlayerCard()`) |
| Spanish text is the approved original; English titles approved: "Lower-back roulette", "The mating dance of calendars"; card 10 keeps the swear: "no fucking idea" | Keep the irreverent register | The UI and game logic are not yet wired to the new deck: waiting for the final Figma specs |
