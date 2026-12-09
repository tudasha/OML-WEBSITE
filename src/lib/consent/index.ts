import * as CookieConsent from "vanilla-cookieconsent";
import { useEffect, useState } from "react";
import {
  CONSENT_COOKIE_NAME,
  CONSENT_MAX_AGE_DAYS,
  CONSENT_REVISION,
  GA_COOKIE_MAX_AGE_SECONDS,
  GA_MEASUREMENT_ID,
  MARKETING_SERVICES,
  POLICY_LAST_UPDATED,
  type EmbedService,
} from "./constants";
import { consentTranslations } from "./translations";

// Gestionarea consimțământului cookies, găzduită de noi (vanilla-cookieconsent, MIT, inclus în
// bundle — nu e un CMP extern, nu trimite date nicăieri).
//
// Reguli implementate:
// - opt-in: analiză și marketing OPRITE implicit; niciun script neesențial înainte de acord.
// - Google Consent Mode v2: valorile implicite „denied” sunt setate în index.html, ÎNAINTE de
//   orice alt script; aici doar le actualizăm după alegere.
// - gtag.js (Google Analytics) se descarcă abia după acordul pt „analiză” (nu „advanced mode”
//   cu ping-uri fără cookie — nimic nu pleacă spre Google fără acord).
// - Dovada consimțământului: cookie-ul oml_consent (consentId, dată, revizie, categorii) +
//   versiunea politicii, salvată în câmpul `data`.
// - Reconfirmare după 12 luni (expirarea cookie-ului) sau când crește CONSENT_REVISION.

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
  }
}

type ConsentValue = "granted" | "denied";

let analyticsLoaded = false;

const gtag = (...args: unknown[]) => {
  // gtag e definit inline în index.html; fallback defensiv dacă lipsește.
  if (typeof window.gtag === "function") {
    window.gtag(...args);
  } else {
    (window.dataLayer = window.dataLayer || []).push(args);
  }
};

const setGaDisabled = (disabled: boolean) => {
  (window as unknown as Record<string, boolean>)[`ga-disable-${GA_MEASUREMENT_ID}`] = disabled;
};

/**
 * Șterge cookie-urile Google Analytics (_ga, _ga_<ID>, _gid) pe toate variantele de domeniu.
 * GA le pune pe domeniul principal cu punct în față (.oradeamusiclab.org), așa că încercăm
 * fiecare nivel de domeniu, nu doar hostname-ul curent.
 */
const eraseAnalyticsCookies = () => {
  const names = document.cookie
    .split(";")
    .map((c) => c.split("=")[0].trim())
    .filter((name) => /^_ga($|_)|^_gid$|^_gat/.test(name));
  if (names.length === 0) return;

  const parts = location.hostname.split(".");
  const domains: (string | undefined)[] = [undefined];
  for (let i = 0; i < parts.length - 1; i++) {
    const domain = parts.slice(i).join(".");
    domains.push(domain, `.${domain}`);
  }

  for (const name of names) {
    for (const domain of domains) {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${
        domain ? `; domain=${domain}` : ""
      }`;
    }
  }
};

const loadGoogleAnalytics = () => {
  if (analyticsLoaded) return;
  analyticsLoaded = true;
  setGaDisabled(false);
  gtag("js", new Date());
  gtag("config", GA_MEASUREMENT_ID, { cookie_expires: GA_COOKIE_MAX_AGE_SECONDS });
  void CookieConsent.loadScript(`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`);
};

/** Sincronizează Consent Mode v2 + încărcarea GA cu alegerea curentă. */
const applyConsent = () => {
  const analytics = CookieConsent.acceptedCategory("analytics");
  const ads = CookieConsent.acceptedService(MARKETING_SERVICES.googleAds, "marketing");
  const value = (granted: boolean): ConsentValue => (granted ? "granted" : "denied");

  gtag("consent", "update", {
    analytics_storage: value(analytics),
    ad_storage: value(ads),
    ad_user_data: value(ads),
    ad_personalization: value(ads),
  });

  if (analytics) {
    loadGoogleAnalytics();
    return;
  }

  // Fără acord pt analiză: oprește GA și curăță cookie-urile _ga. Acoperă și cookie-urile
  // rămase de pe versiunea veche a site-ului, care încărca GA fără acord.
  setGaDisabled(true);
  eraseAnalyticsCookies();
  if (analyticsLoaded) {
    // gtag.js nu se poate „descărca” din pagină după ce a rulat — reîncărcarea garantează că
    // retragerea acordului oprește imediat orice colectare.
    location.reload();
  }
};

/** Salvează versiunea politicii în dovada consimțământului (pe lângă dată/revizie/categorii). */
const recordPolicyVersion = () => {
  CookieConsent.setCookieData({
    value: { policyVersion: POLICY_LAST_UPDATED },
    mode: "update",
  });
};

/**
 * Trimite o copie a dovezii pe serverul nostru (POST /api/consent, backend-ul event-checkin-app),
 * ca să putem demonstra consimțământul și dacă vizitatorul și-a șters cookie-urile (GDPR art. 7(1)).
 * Fără date personale: doar ID-ul aleator, datele, versiunile și alegerile — fără IP stocat, fără
 * nume. „Fire and forget”: dacă serverul doarme sau cererea eșuează, site-ul nu e afectat.
 * `keepalive` lasă cererea să ajungă chiar dacă pagina se reîncarcă imediat (retragere acord).
 */
const logConsentToServer = () => {
  const apiUrl = import.meta.env.VITE_API_URL;
  if (!apiUrl) return; // dev local fără backend
  try {
    const cookie = CookieConsent.getCookie();
    const prefs = CookieConsent.getUserPreferences();
    const body = {
      consentId: cookie.consentId,
      consentTimestamp: cookie.consentTimestamp,
      lastConsentTimestamp: cookie.lastConsentTimestamp,
      revision: cookie.revision,
      policyVersion: POLICY_LAST_UPDATED,
      acceptType: prefs.acceptType,
      categories: prefs.acceptedCategories,
      services: Object.values(prefs.acceptedServices).flat(),
      language: cookie.languageCode === "en" ? "en" : "ro",
    };
    void fetch(`${apiUrl}/api/consent`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      keepalive: true,
    }).catch(() => {});
  } catch {
    // dovada rămâne oricum în cookie-ul din browser
  }
};

const marketingService = (label: string) => ({ label });

export const initConsent = () => {
  // Curățenie înainte de orice alegere: cookie-urile _ga puse de versiunea veche a site-ului.
  setGaDisabled(true);

  void CookieConsent.run({
    mode: "opt-in",
    revision: CONSENT_REVISION,
    // Nu blocăm accesul la site: fără overlay, pagina rămâne complet utilizabilă.
    disablePageInteraction: false,
    // Fără ⨯ pe banner: alegerea se face explicit, prin cele trei butoane.
    cookie: {
      name: CONSENT_COOKIE_NAME,
      expiresAfterDays: CONSENT_MAX_AGE_DAYS,
      sameSite: "Lax",
    },
    guiOptions: {
      consentModal: {
        layout: "box wide",
        position: "bottom left",
        // „Accept toate” și „Refuz toate” cu aceeași mărime și același stil.
        equalWeightButtons: true,
        flipButtons: false,
      },
      preferencesModal: {
        layout: "box",
        equalWeightButtons: true,
        flipButtons: false,
      },
    },
    categories: {
      necessary: { enabled: true, readOnly: true },
      analytics: { enabled: false },
      marketing: {
        enabled: false,
        services: {
          [MARKETING_SERVICES.googleAds]: marketingService("Google — semnale de publicitate / advertising signals"),
          [MARKETING_SERVICES.youtube]: marketingService("YouTube (Google)"),
          [MARKETING_SERVICES.instagram]: marketingService("Instagram (Meta)"),
          [MARKETING_SERVICES.spotify]: marketingService("Spotify"),
        },
      },
    },
    language: {
      default: "ro",
      autoDetect: "browser",
      translations: consentTranslations,
    },
    onFirstConsent: () => {
      recordPolicyVersion();
      logConsentToServer();
    },
    onConsent: applyConsent,
    onChange: () => {
      recordPolicyVersion();
      // Înainte de applyConsent: la retragerea acordului pt analiză, applyConsent reîncarcă pagina.
      logConsentToServer();
      applyConsent();
    },
  }).then(() => {
    // Fără alegere validă (prima vizită, expirat, revizie nouă): șterge cookie-urile _ga vechi.
    if (!CookieConsent.validConsent()) eraseAnalyticsCookies();
  });
};

/** Deschide panoul „Setări cookies” (link-ul din footer, pagina de politică). */
export const openCookieSettings = () => CookieConsent.showPreferences();

export interface ConsentRecord {
  consentId: string;
  consentTimestamp: string;
  lastConsentTimestamp: string;
  revision: number;
  categories: string[];
  services: Record<string, string[]>;
  policyVersion?: string;
}

/** Dovada consimțământului salvată în browser, sau null dacă nu există o alegere validă. */
export const getConsentRecord = (): ConsentRecord | null => {
  if (!CookieConsent.validConsent()) return null;
  const cookie = CookieConsent.getCookie();
  return {
    consentId: cookie.consentId,
    consentTimestamp: cookie.consentTimestamp,
    lastConsentTimestamp: cookie.lastConsentTimestamp,
    revision: cookie.revision,
    categories: cookie.categories,
    services: cookie.services,
    policyVersion: (cookie.data as { policyVersion?: string } | null)?.policyVersion,
  };
};

const CONSENT_EVENTS = ["cc:onConsent", "cc:onChange"] as const;

/** Re-randează componenta când se schimbă consimțământul. Întoarce dovada curentă. */
export const useConsentRecord = () => {
  const [record, setRecord] = useState(getConsentRecord);
  useEffect(() => {
    const update = () => setRecord(getConsentRecord());
    CONSENT_EVENTS.forEach((e) => window.addEventListener(e, update));
    update();
    return () => CONSENT_EVENTS.forEach((e) => window.removeEventListener(e, update));
  }, []);
  return record;
};

/** true dacă vizitatorul a acceptat serviciul de embed respectiv (categoria marketing). */
export const useEmbedConsent = (service: EmbedService) => {
  const record = useConsentRecord();
  const accepted = !!record?.services?.marketing?.includes(MARKETING_SERVICES[service]);
  const accept = () => {
    // acceptService cu un singur nume ar RESPINGE celelalte servicii deja acceptate din
    // categorie (verificat în sursa bibliotecii) — trimitem lista completă.
    const current = CookieConsent.getUserPreferences().acceptedServices.marketing ?? [];
    CookieConsent.acceptService([...new Set([...current, MARKETING_SERVICES[service]])], "marketing");
    // Alegerea e acum salvată (necesare + acest embed; restul rămâne refuzat, implicit opt-in),
    // așa că banner-ul nu mai are rost deschis. Restul se schimbă din „Setări cookies”.
    CookieConsent.hide();
  };
  return { accepted, accept };
};
