# Oradea Music Lab — public website

Public site for Asociația Oradea Music Lab (oradeamusiclab.org). See `../../CLAUDE.md` for the
whole OML workspace (this site + the check-in app/backend in `~/OML/android-app`).

## Stack & commands
Vite 5 + React 18 + TypeScript + Tailwind 3 + shadcn-ui (`src/components/ui/`) + framer-motion +
react-router-dom. Originally generated with Lovable (README.md is still Lovable boilerplate).

```bash
npm install
npm run dev       # http://localhost:5173  (./start.sh does install + dev)
npm run build     # must pass before pushing
npm test          # vitest (only a placeholder test exists)
npm run lint      # remaining errors are pre-existing ones in src/components/ui/
```
Deploy: push to `main` → Render static site `oml-website` rebuilds (`render.yaml`; SPA rewrite to
index.html; `VITE_API_URL` is baked in at build time).

## Routes (`src/App.tsx`)
`/` home · `/eveniment` events · `/despre` about · `/echipa` team · `/contact` · `/doneaza` donate
(Stripe payment link) · `/inregistrare` registration (the only page calling the backend) ·
`/politica-cookies` cookie policy · `/politica-confidentialitate` privacy policy (both RO, `?lang=en`
for EN; shared frame `src/components/LegalPage.tsx` + `src/lib/legal.ts`).

## Where things live
- **Event data** — `src/data/events.ts` is the single source of truth (`nextEvent`, `pastEvents`).
  Edit events only there. Max 3 gallery photos per event, never the poster.
- **Team** — roster array at the top of `src/pages/Team.tsx` (name, role, photo). Roles use
  "Director …" (not "Manager"); removed members' photos stay in `src/assets/team/`.
- **Layout** — `Layout.tsx` (global looping background video), `Header.tsx` (floating card),
  `Footer.tsx` (association legal data + cookie links), `IntroOverlay.tsx` (logo intro, once per session).
- **Design tokens** — `src/index.css` + `tailwind.config.ts`: brand orange `--primary`, cream,
  dark; Poppins (body) / Space Grotesk (headings), **self-hosted** via `@fontsource` in `main.tsx`.
  White text on orange fails WCAG AA — use dark `--foreground` text on orange.
- **Plan/history** — `HOMEPAGE_REDESIGN_PLAN.md` (Romanian): phases 0–15 of the redesign, client
  decisions, what was rejected and why. Read it before changing content or design.

## Cookie consent (GDPR / Law 506/2004) — `src/lib/consent/`
Self-hosted `vanilla-cookieconsent` v3 + Google Consent Mode v2.
- `index.html` sets every Consent Mode signal to `denied` before any script. **Do not add
  third-party scripts to index.html** — load them through `src/lib/consent/index.ts` after consent.
- Google Analytics (`G-2N3KSD4QNB`) loads only after the "analytics" category is accepted;
  withdrawing consent deletes `_ga*` cookies and reloads the page.
- Third-party embeds (YouTube/Instagram/Spotify) must use `src/components/ConsentEmbed.tsx`
  (placeholder until the "marketing" service is accepted).
- Consent proof lives in the `oml_consent` cookie (12 months). **When cookies/scripts/embeds
  change: bump `CONSENT_REVISION` and `POLICY_LAST_UPDATED` in `constants.ts`, and update the
  tables in both `translations.ts` and `src/pages/CookiePolicy.tsx`.**
- Every first consent / change is also POSTed (no IP, no personal data) to the backend's
  `POST /api/consent` (`logConsentToServer` in `index.ts`); the backend keeps it 3 years.
- **Privacy policy** (`src/pages/PrivacyPolicy.tsx`) describes exactly what the registration
  form + backend do (fields, Render US hosting, retention "until registrations open for the next
  edition", Stripe, Gmail, photos). If the form, backend, hosting or retention changes, update it
  and `PRIVACY_POLICY_UPDATED`. Neither policy has had a lawyer's review yet.

## Rules
- Don't invent or reword content (texts, stats, testimonials, event details) without client approval.
- Keep the palette, fonts and tone. No glassmorphism.
- Supabase is **not used** (leftover migrations/dependency only); the Instagram feed was dropped.
- `.env` is not needed for dev; only `VITE_API_URL` exists.
