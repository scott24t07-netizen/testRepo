# Valentine Proposal – Implemented Features

All previously suggested upgrades have been added to the app.

---

## Personalization & Sharing
- **Custom message / “From: Name”** – Use `?from=Alex` in the URL to show “From: Alex” on the card.
- **Date on card** – Use `?date=February 14, 2026` or leave empty for today’s date (e.g. “February 9, 2026”).
- **Open Graph / meta** – `metadata` in `app/layout.tsx` sets `openGraph`, `twitter`, and `viewport.themeColor` for nice link previews. Set `NEXT_PUBLIC_SITE_URL` for production.

---

## Delight & Polish
- **Sound** – Short celebration chime (Web Audio) when the user taps “Yes” (`lib/sound.ts`).
- **Haptic** – Light vibration on “Yes” on supported devices (`navigator.vibrate(50)`).
- **Confetti** – Multiple bursts (center + sides) on “Yes”.
- **“Ask again”** – After “Yes”, a “Ask someone else?” button resets the card and clears `?to=` so you can share a fresh link.

---

## Content
- **Multiple illustrations** – Proposal card picks randomly from two images (`PROPOSAL_IMAGES` in `lib/constants.ts`).
- **Story slides** – After “Yes”, 2–3 slides: “Our story”, “First date”, “Today”. Override with `?story1=...&story2=...&story3=...`.
- **Countdown** – “X days until Valentine’s” on the proposal screen (next Feb 14).

---

## Technical
- **PWA** – `public/manifest.json` and `public/sw.js`; link and theme color in layout. Users can “Add to Home Screen”.
- **Analytics** – `lib/analytics.ts`: `track('viewed')`, `track('clicked_yes')`, `track('shared')`. Wire to GA4 or your backend in production.
- **i18n** – English and Spanish. Use `?lang=es` for Spanish. Strings in `lib/i18n.ts`.

---

## Design
- **Dark mode** – Follows `prefers-color-scheme: dark` when no theme is saved; theme switcher can set “Dark” explicitly.
- **Themes** – Header theme switcher: **Classic red**, **Blush pink**, **Dark romance**. Stored in `localStorage` as `valentine-theme`.
- **Font** – “Dancing Script” used for the main question headline (`font-headline`); body stays Be Vietnam Pro.

---

## URL parameters

| Param   | Example        | Effect |
|--------|-----------------|--------|
| `to`   | `?to=Ramya`     | “Will you be my Valentine, Ramya?” and personalized acceptance text. |
| `from` | `?from=Alex`    | Shows “From: Alex” on the card. |
| `date` | `?date=Feb 14`  | Custom date line on the card. |
| `lang` | `?lang=es`      | Spanish UI. |
| `story1`, `story2`, `story3` | `?story1=Meet&story2=First date` | Custom story slide titles after “Yes”. |
