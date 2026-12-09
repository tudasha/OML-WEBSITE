import type CookieConsent from "vanilla-cookieconsent";
import { CONSENT_COOKIE_NAME, COOKIE_POLICY_PATH } from "./constants";

// Textele banner-ului și ale panoului „Setări cookies”, în română și engleză.
// Tabelele de cookie-uri trebuie să rămână identice cu cele din src/pages/CookiePolicy.tsx.

const ro: CookieConsent.Translation = {
  consentModal: {
    title: "Cookie-uri doar cu acordul tău",
    description:
      "Folosim cookie-uri strict necesare ca site-ul să funcționeze. Cu acordul tău, am folosi și cookie-uri de <strong>analiză</strong> (Google Analytics), ca să înțelegem cum e folosit site-ul, și de <strong>marketing</strong>, pentru conținut încorporat de pe YouTube, Instagram sau Spotify. Nimic din acestea nu se încarcă înainte să alegi. Îți poți schimba oricând decizia din „Setări cookies”, în subsolul paginii.{{revisionMessage}}",
    revisionMessage:
      "<br><br><strong>Am actualizat lista de cookie-uri</strong> de la ultima ta alegere, așa că îți cerem din nou acordul.",
    acceptAllBtn: "Accept toate",
    acceptNecessaryBtn: "Refuz toate",
    showPreferencesBtn: "Personalizează",
    footer: `<a href="${COOKIE_POLICY_PATH}">Politica de cookies</a>`,
  },
  preferencesModal: {
    title: "Setări cookies",
    acceptAllBtn: "Accept toate",
    acceptNecessaryBtn: "Refuz toate",
    savePreferencesBtn: "Salvează alegerile",
    closeIconLabel: "Închide",
    serviceCounterLabel: "serviciu|servicii",
    sections: [
      {
        title: "Cum folosim cookie-urile",
        description:
          "Alege ce categorii accepți. Cele de analiză și marketing sunt oprite până le activezi tu. Poți reveni oricând aici din link-ul „Setări cookies” din subsolul paginii, iar retragerea acordului e la fel de simplă ca acordarea lui.",
      },
      {
        title: 'Strict necesare <span class="pm__badge oml-always-on">Mereu active</span>',
        description:
          "Sunt necesare ca site-ul să funcționeze și ca să îți ținem minte alegerea privind cookie-urile. Nu te urmăresc și nu pot fi dezactivate.",
        linkedCategory: "necessary",
        cookieTable: {
          headers: { name: "Nume", provider: "Furnizor", purpose: "Scop", duration: "Durată" },
          body: [
            {
              name: CONSENT_COOKIE_NAME,
              provider: "Oradea Music Lab",
              purpose: "Păstrează alegerea ta și dovada consimțământului (dată, versiune, categorii)",
              duration: "12 luni",
            },
            {
              name: "oml-intro-shown",
              provider: "Oradea Music Lab",
              purpose: "Stocare de sesiune (nu cookie): animația de intro apare o singură dată pe vizită",
              duration: "Până închizi tab-ul",
            },
          ],
        },
      },
      {
        title: "Analiză",
        description:
          "Ne ajută să vedem, agregat, câți vizitatori avem și ce pagini citesc, ca să îmbunătățim site-ul. Folosim Google Analytics 4, care se încarcă doar dacă accepți această categorie.",
        linkedCategory: "analytics",
        cookieTable: {
          headers: { name: "Nume", provider: "Furnizor", purpose: "Scop", duration: "Durată" },
          body: [
            {
              name: "_ga",
              provider: "Google Ireland Ltd.",
              purpose: "Deosebește vizitatorii unici, statistic",
              duration: "13 luni",
            },
            {
              name: "_ga_2N3KSD4QNB",
              provider: "Google Ireland Ltd.",
              purpose: "Păstrează starea sesiunii pentru statistici",
              duration: "13 luni",
            },
          ],
        },
      },
      {
        title: "Marketing",
        description:
          "Acoperă conținutul încorporat de la terți (videoclipuri YouTube, postări Instagram, playere Spotify), care poate seta cookie-uri proprii, și semnalele de publicitate Google. Până accepți, în locul lor vezi un înlocuitor cu link direct. Momentan nu folosim pixeli de publicitate.",
        linkedCategory: "marketing",
      },
      {
        title: "Mai multe informații",
        description: `Detalii despre fiecare cookie, despre drepturile tale și despre cum ne poți contacta găsești în <a href="${COOKIE_POLICY_PATH}">Politica de cookies</a>. Ne poți scrie la <a href="mailto:contact@oradeamusiclab.org">contact@oradeamusiclab.org</a>.`,
      },
    ],
  },
};

const en: CookieConsent.Translation = {
  consentModal: {
    title: "Cookies only with your consent",
    description:
      "We use strictly necessary cookies to keep this site working. With your consent, we would also use <strong>analytics</strong> cookies (Google Analytics) to understand how the site is used, and <strong>marketing</strong> cookies for embedded content from YouTube, Instagram or Spotify. None of these load before you choose. You can change your decision at any time via “Cookie settings” in the page footer.{{revisionMessage}}",
    revisionMessage:
      "<br><br><strong>We have updated our cookie list</strong> since your last choice, so we are asking for your consent again.",
    acceptAllBtn: "Accept all",
    acceptNecessaryBtn: "Reject all",
    showPreferencesBtn: "Customise",
    footer: `<a href="${COOKIE_POLICY_PATH}?lang=en">Cookie policy</a>`,
  },
  preferencesModal: {
    title: "Cookie settings",
    acceptAllBtn: "Accept all",
    acceptNecessaryBtn: "Reject all",
    savePreferencesBtn: "Save my choices",
    closeIconLabel: "Close",
    serviceCounterLabel: "service|services",
    sections: [
      {
        title: "How we use cookies",
        description:
          "Choose which categories you accept. Analytics and marketing stay off until you switch them on. You can come back here at any time via the “Cookie settings” link in the footer, and withdrawing consent is as easy as giving it.",
      },
      {
        title: 'Strictly necessary <span class="pm__badge oml-always-on">Always active</span>',
        description:
          "Required for the site to work and to remember your cookie choice. They do not track you and cannot be switched off.",
        linkedCategory: "necessary",
        cookieTable: {
          headers: { name: "Name", provider: "Provider", purpose: "Purpose", duration: "Duration" },
          body: [
            {
              name: CONSENT_COOKIE_NAME,
              provider: "Oradea Music Lab",
              purpose: "Stores your choice and the proof of consent (date, version, categories)",
              duration: "12 months",
            },
            {
              name: "oml-intro-shown",
              provider: "Oradea Music Lab",
              purpose: "Session storage (not a cookie): the intro animation plays only once per visit",
              duration: "Until you close the tab",
            },
          ],
        },
      },
      {
        title: "Analytics",
        description:
          "Helps us see, in aggregate, how many people visit and which pages they read, so we can improve the site. We use Google Analytics 4, which only loads if you accept this category.",
        linkedCategory: "analytics",
        cookieTable: {
          headers: { name: "Name", provider: "Provider", purpose: "Purpose", duration: "Duration" },
          body: [
            {
              name: "_ga",
              provider: "Google Ireland Ltd.",
              purpose: "Distinguishes unique visitors, statistically",
              duration: "13 months",
            },
            {
              name: "_ga_2N3KSD4QNB",
              provider: "Google Ireland Ltd.",
              purpose: "Keeps session state for statistics",
              duration: "13 months",
            },
          ],
        },
      },
      {
        title: "Marketing",
        description:
          "Covers third-party embedded content (YouTube videos, Instagram posts, Spotify players), which may set its own cookies, and Google advertising signals. Until you accept, you see a placeholder with a direct link instead. We currently use no advertising pixels.",
        linkedCategory: "marketing",
      },
      {
        title: "More information",
        description: `Details on each cookie, your rights and how to contact us are in our <a href="${COOKIE_POLICY_PATH}?lang=en">Cookie policy</a>. You can write to us at <a href="mailto:contact@oradeamusiclab.org">contact@oradeamusiclab.org</a>.`,
      },
    ],
  },
};

export const consentTranslations = { ro, en };
