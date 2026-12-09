// Constante pentru consimțământul cookies (Legea 506/2004 art. 4(5) + GDPR art. 6(1)(a), 7).
//
// ⚠️ REGULĂ: de fiecare dată când adaugi/elimini un cookie, un script de terță parte sau un
// embed (YouTube, Instagram, Spotify, pixeli etc.):
//   1. crește CONSENT_REVISION cu 1 → toți vizitatorii primesc din nou banner-ul, cu mesajul
//      „am actualizat lista de cookie-uri” (consimțământul vechi nu mai acoperă lista nouă);
//   2. actualizează tabelele din src/lib/consent/translations.ts ȘI din
//      src/pages/CookiePolicy.tsx, plus POLICY_LAST_UPDATED de mai jos.

/** Versiunea listei de cookie-uri. Se salvează în dovada consimțământului. */
export const CONSENT_REVISION = 1;

/** Data ultimei actualizări a Politicii de cookies (afișată pe pagină + salvată în dovadă). */
export const POLICY_LAST_UPDATED = "2026-12-09";

/** Numele cookie-ului în care se păstrează alegerea + dovada consimțământului. */
export const CONSENT_COOKIE_NAME = "oml_consent";

/** Consimțământul expiră după 12 luni de la alegere → banner-ul reapare. */
export const CONSENT_MAX_AGE_DAYS = 365;

/** Google Analytics 4 — se încarcă DOAR după acordul pentru categoria „analiză”. */
export const GA_MEASUREMENT_ID = "G-2N3KSD4QNB";

/** Durata cookie-urilor _ga: 13 luni (în loc de 2 ani, implicit la Google). */
export const GA_COOKIE_MAX_AGE_SECONDS = 13 * 30 * 24 * 60 * 60;

export const COOKIE_POLICY_PATH = "/politica-cookies";

/** Serviciile din categoria „marketing”. Embed-urile folosesc aceleași chei. */
export const MARKETING_SERVICES = {
  googleAds: "google_ads",
  youtube: "youtube",
  instagram: "instagram",
  spotify: "spotify",
} as const;

export type EmbedService = "youtube" | "instagram" | "spotify";
