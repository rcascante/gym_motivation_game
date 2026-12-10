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

## 9 Dec 2026 — Redesign v2 (branch `redesign-v2`, not deployed)

Source of truth: Figma «Good Intentions — mobile» (pages Pages + Componentes). Tokens in `app/tokens.css` mirror the Figma variables (same names as their WEB code syntax).

| Decision | Why |
|---|---|
| Only the 10 cards of `lib/good-intentions-deck.ts`; card shows title, situation, challenge (blue) and freedom | Approved deck; the 15 Figma cards were placeholders. HMW never shown in the game |
| API receives `cardId` + `viewedCardIds`; server derives `hmw_id` from the card | Players never send or see the HMW; no DB migration needed |
| Round, drafts (per card) and progress stored in localStorage (`gi-round-v1`) | Survive navigation and reloads, as designed |
| Desktop game = Claude's proposal (40/60 workbench, section «Propuesta · Juego en escritorio») | Rita asked for a proposal |
| All values even (multiples of 2) | Rita's rule |

### Deviations from Figma / pending approval
- **EN copy for research chapters, home meta line and a few labels**: Figma has ES only → proposed translations in `lib/content/en.ts`. PENDING APPROVAL.
- **Privacy notice**: kept (legal), reachable from the write card; removed mention of the mentorship and the old name; "what I store" now says "the card it answers". PENDING APPROVAL.
- **Error messages**: reused the approved MVP copy (no error copy in Figma).
- **Sending state** «Enviando tu idea…» reused from MVP copy.
- **Photo in chapter 01**: `public/carteles-recruiting.jpg`, sent by Rita (resized to 800 px).
- **Artefact viewers** show «Captura pendiente» as in Figma; private research documents are not published.
- **Dictation and on-screen keyboard** (Figma prototype simulations) not built: the web uses the device keyboard.
- **Pause** opens as a dialog when tapping Investigación during a round; the full research stays one tap away and the round is kept.

## 10 Dec 2026 — Rebuild from Figma v2 (branch `redesign-v2`, not deployed)

| Decision | Why |
|---|---|
| Deck v2 (`2026-12-10-v2`): 10 cards × 6 fields (title, prompt, freedom, acceptHeading, acceptMessage, counterLabel) from Figma «Textos» | New approved deck; confirmation is per card |
| Internal HMW kept per card; gi-07 (Tetris existencial) → consistency | Approved by Rita |
| Desktop game = one centred 400 px column (turn + progress, card, actions); card desktop 400 × 552 min (468 on viewports ≤ 800 px high) | Figma v2 «Columna de juego» |
| Desktop text styles: each mobile style switches to its Escritorio/* pair at ≥ 900 px | Same mapping as Figma |
| Icons from the Figma library (Icono / *), no arrow characters in labels | Rita: icons must be a library |
| Research copy = desktop copy (mobile adapted in Figma) | Rita |
| Research artefacts: anonymised; «Solicitar acceso» opens a restricted Miro board (env `NEXT_PUBLIC_MIRO_*_URL`) in a new tab | Rita; the site never hosts the documents |
| Participation time and «Ver mi resumen» removed; at 5/5 the confirmation card offers «Jugar otra ronda» | Figma v2 |

### Pending approval / missing
- EN of the new deck, research copy and viewer message: proposals in `lib/content/en.ts` and `lib/good-intentions-deck.ts`.
- Method card 03 body «para agrupar patrones, contradicciones y necesidades.» — approved 10 Dec.
- Artefact previews: `public/investigacion/*.jpg`, anonymised images sent by Rita, resized to 800 px so small text is not legible. All three open the same restricted Miro board (env vars can override per artefact).
- Spanish first; English review comes after. Default language is ES until the English is reviewed (EN still available via the switch and `?lang=en`).
- Privacy notice link in the write card is kept (not in Figma; legal).

### 10 Dec 2026 — review fixes
- Home: content centred vertically; signature centred.
- Nav «Investigación» always goes to /investigacion (round is kept). The pause sheet is removed. PENDING: «¿Seguro que quieres salir?» modal during a round (design to come).
- Chapter 03 ends like Figma: centred closing block without box and no chapter footer.
- Viewer: the artefact's anonymised preview is the background of the access area, behind a paper veil.

### 10 Dec 2026 — iconography system (approved: "me convence")
- 19 original hand-drawn icons, one language, two families: functional icons (nav 20 px, 2 px stroke) and expressive mini-illustrations (cards 130, chapters 78, discoveries 48).
- Defaults applied because there was no answer on the three open questions: subtle irregularity; 2 px nav stroke (was 1.67); discovery icon placed above the title at 48 px (the only composition addition).
- Figma: Componentes › section "Iconografía". Colours bound to icono/principal, icono/acento, icono/sobre-accion and fondo/superficie. New swap properties: "Icono capítulo" (Tarjeta de capítulo) and "Icono" (Carta de descubrimiento). Carta › Motivo now offers the 10 card illustrations.
- Code: `components/Icons.tsx` uses the same drawings. The Reto and Guardada cards show their own card illustration in place of the door.
- Side effect: the mobile discovery carousel grew 64 px, and the mobile chapter 03 screen grew too, by 64 px (1323 → 1387).

### Deferred (Rita, 10 Dec): wait for the new illustrations
OG image, favicon (still the old Brainstorm & Chill assets), per-page titles, 404 page, game loading state, send button width, privacy link position, home desktop alignment.

### 10 Dec 2026: insight cards and mobile carousels (approved by Rita)
- **Discovery cards** are now two-sided insight cards: illustration, title, «Pensaba que…» and «Descubrí que…» on the front, the original HMW on the back. Copy is Rita's, with no numbering. The EN copy was approved in the same review.
- **Flip:** CSS 3D rotateY, 420 ms. Both faces share one grid cell, so a card is as tall as its tallest face and there is no layout jump. Focus moves to the action on the other face. Under reduced motion the swap is instant.
- **New illustrations:** constancia (two calendars), confianza (posture correction) and autonomía (advice bubbles), at 80 px.
- **Mobile carousels** (Descubrimientos and La investigación): no tabs. Three 8 px dots, clickable (24 px hit area) and synced to scroll.
- **Figma:** component «Detrás del juego / Carta de insight» (Cara × Formato). The proposal screens live in Pantallas › «Propuesta · Tarjetas de insight». Separators stay at 1 px. The multiples-of-2 rule applies to type, spacing and element sizes, not to illustration strokes.

### 10 Dec 2026: motion pass (approved, following the `animate` skill)
- **Tokens:** `--ease-out`, `--ease-in-out` and durations of 160, 200, 250 and 420 ms. Every animation uses them.
- **Feedback:** buttons scale to 0.97 on press. Chapter cards lift 2 px on hover and their arrow moves 4 px. The text field eases its border colour. All hover effects only apply with a mouse.
- **Navigation:** the selected-section background slides between items. After a client navigation, the page content fades in and rises 8 px. The first load does not animate.
- **Home:** on the first visit, the letter, the signature and the CTA enter with a 50–220 ms stagger.
- **Dialogs:** scale and fade on both enter and exit (`@starting-style` and `allow-discrete`).
- **Reduced motion:** fewer and gentler. Movement is removed, fades stay, and the insight card flip becomes an instant swap.
- **Not animated:** the language switch, keyboard actions, and content appearing on scroll.
