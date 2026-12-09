import { createContext, useContext, type ReactNode } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Cookie, Settings } from "lucide-react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { openCookieSettings, useConsentRecord } from "@/lib/consent";
import {
  CONSENT_COOKIE_NAME,
  CONSENT_REVISION,
  GA_MEASUREMENT_ID,
  POLICY_LAST_UPDATED,
} from "@/lib/consent/constants";

// Politica de cookies (RO + EN). Structură conform Legii 506/2004, Directivei 2002/58/CE
// (ePrivacy) art. 5(3), GDPR art. 7, 12–13 și Ghidurilor EDPB 05/2020 privind consimțământul.
// ⚠️ Tabelele de aici trebuie să rămână identice cu cele din src/lib/consent/translations.ts.

type Lang = "ro" | "en";

interface CookieRow {
  name: string;
  provider: string;
  purpose: string;
  duration: string;
  type: string;
}

const EMAIL = "contact@oradeamusiclab.org";
const mail = <a href={`mailto:${EMAIL}`}>{EMAIL}</a>;

const formatDate = (iso: string, lang: Lang) =>
  new Intl.DateTimeFormat(lang === "ro" ? "ro-RO" : "en-GB", { dateStyle: "long" }).format(new Date(iso));

const formatDateTime = (iso: string, lang: Lang) =>
  new Intl.DateTimeFormat(lang === "ro" ? "ro-RO" : "en-GB", { dateStyle: "long", timeStyle: "short" }).format(
    new Date(iso),
  );

const content: Record<
  Lang,
  {
    title: string;
    intro: string;
    updated: string;
    version: string;
    tableHeaders: [string, string, string, string, string];
    necessaryRows: CookieRow[];
    analyticsRows: CookieRow[];
    sections: { id: string; title: string; body: ReactNode }[];
    yourChoice: string;
    noChoice: string;
    choiceLabels: { id: string; date: string; updated: string; revision: string; categories: string };
    categoryNames: Record<string, string>;
    settingsBtn: string;
    switchLang: string;
  }
> = {
  ro: {
    title: "Politica de cookies",
    intro:
      "Această politică explică ce cookie-uri și tehnologii similare folosește site-ul oradeamusiclab.org, de ce, cât timp și cum îți poți da sau retrage acordul.",
    updated: "Ultima actualizare",
    version: "Versiunea listei de cookie-uri",
    tableHeaders: ["Nume", "Furnizor", "Scop", "Durată", "Tip"],
    necessaryRows: [
      {
        name: CONSENT_COOKIE_NAME,
        provider: "Oradea Music Lab",
        purpose: "Păstrează alegerea ta și dovada consimțământului (ID anonim, dată, versiune, categorii)",
        duration: "12 luni",
        type: "Cookie propriu",
      },
      {
        name: "oml-intro-shown",
        provider: "Oradea Music Lab",
        purpose: "Animația de intro apare o singură dată pe vizită",
        duration: "Până închizi tab-ul",
        type: "Stocare de sesiune",
      },
    ],
    analyticsRows: [
      {
        name: "_ga",
        provider: "Google Ireland Ltd.",
        purpose: "Deosebește vizitatorii unici, în scop statistic",
        duration: "13 luni",
        type: "Cookie terță parte, setat pe domeniul nostru",
      },
      {
        name: `_ga_${GA_MEASUREMENT_ID.replace("G-", "")}`,
        provider: "Google Ireland Ltd.",
        purpose: "Păstrează starea sesiunii pentru statistici",
        duration: "13 luni",
        type: "Cookie terță parte, setat pe domeniul nostru",
      },
    ],
    sections: [
      {
        id: "operator",
        title: "1. Cine suntem",
        body: (
          <>
            <p>
              Operatorul datelor este <strong>Asociația Oradea Music Lab</strong>, CUI 54592076, înscrisă în Registrul
              Asociațiilor și Fundațiilor sub nr. 30/A/15.04.2026, cu sediul în Mun. Oradea, str. Evreilor Deportați nr.
              4A, sc. A, parter, ap. 6, jud. Bihor, România.
            </p>
            <p>Pentru orice întrebare despre cookie-uri sau datele tale ne poți scrie la {mail}.</p>
          </>
        ),
      },
      {
        id: "ce-sunt",
        title: "2. Ce sunt cookie-urile",
        body: (
          <p>
            Cookie-urile sunt fișiere text mici pe care un site le salvează în browserul tău. Tehnologii similare, cum ar
            fi stocarea locală sau de sesiune a browserului, funcționează asemănător. În această politică le numim pe
            toate „cookie-uri”.
          </p>
        ),
      },
      {
        id: "temei",
        title: "3. Temeiul legal",
        body: (
          <>
            <p>
              Conform art. 4 alin. (5) din Legea nr. 506/2004 și art. 5 alin. (3) din Directiva 2002/58/CE, folosim
              cookie-uri care nu sunt strict necesare <strong>numai cu acordul tău prealabil</strong>. Prelucrarea datelor
              obținute prin ele se bazează pe consimțământ, conform art. 6 alin. (1) lit. a) și art. 7 din Regulamentul
              (UE) 2016/679 (GDPR).
            </p>
            <p>
              Cookie-urile strict necesare sunt scutite de consimțământ, conform aceleiași legi, pentru că fără ele nu
              putem furniza serviciul pe care l-ai cerut, inclusiv păstrarea alegerii tale privind cookie-urile.
            </p>
          </>
        ),
      },
      {
        id: "categorii",
        title: "4. Ce cookie-uri folosim",
        body: (
          <>
            <h3>Strict necesare (mereu active)</h3>
            <p>Țin site-ul funcțional și îți rețin alegerea. Nu te urmăresc și nu pot fi dezactivate.</p>
            <CookieTableSlot kind="necessary" />
            <h3>Analiză (oprite implicit)</h3>
            <p>
              Folosim Google Analytics 4 ca să vedem, agregat, câți vizitatori avem și ce pagini citesc. Scriptul Google
              se încarcă <strong>doar după ce accepți</strong> această categorie. Am redus durata cookie-urilor la 13
              luni (implicit, Google le păstrează 2 ani).
            </p>
            <CookieTableSlot kind="analytics" />
            <h3>Marketing (oprite implicit)</h3>
            <p>
              Acoperă conținutul încorporat de la terți: videoclipuri YouTube (Google), postări Instagram (Meta) și
              playere Spotify. Acestea pot seta cookie-uri proprii, pe domeniile lor, conform politicilor lor. Până
              accepți, în locul lor vezi un înlocuitor cu link direct către conținut. Tot aici intră semnalele de
              publicitate Google (Consent Mode). <strong>În prezent nu folosim pixeli de publicitate</strong> și nu
              facem profilare în scop publicitar.
            </p>
          </>
        ),
      },
      {
        id: "consent-mode",
        title: "5. Google Consent Mode v2",
        body: (
          <p>
            La fiecare încărcare a paginii, toate semnalele de consimțământ Google (analiză, stocare publicitară, date
            ale utilizatorului pentru publicitate, personalizare) pornesc pe <em>„refuzat”</em>. Ele se schimbă doar
            pentru categoriile pe care le accepți explicit. Până atunci nu se trimite nimic către Google.
          </p>
        ),
      },
      {
        id: "transfer",
        title: "6. Terți și transferuri în afara UE",
        body: (
          <>
            <p>
              Google Analytics este furnizat de Google Ireland Ltd. Datele pot fi transferate către Google LLC (SUA), care
              participă la cadrul UE–SUA privind protecția datelor (EU-U.S. Data Privacy Framework), recunoscut de
              Comisia Europeană prin decizia de adecvare din 10 iulie 2023.
            </p>
            <p>
              Fonturile site-ului și instrumentul de gestionare a consimțământului sunt găzduite de noi. Nu le încărcăm
              de pe servere externe. Linkurile de plată și donație duc pe site-ul Stripe, unde se aplică politica Stripe.
            </p>
          </>
        ),
      },
      {
        id: "acord",
        title: "7. Cum îți dai sau îți retragi acordul",
        body: (
          <>
            <p>
              La prima vizită îți arătăm un banner cu trei opțiuni: „Accept toate”, „Refuz toate” și „Personalizează”.
              Categoriile opționale nu sunt bifate dinainte, iar site-ul poate fi folosit complet și fără să alegi.
            </p>
            <p>
              Îți poți schimba sau retrage acordul oricând, la fel de ușor, din link-ul{" "}
              <strong>„Setări cookies”</strong> din subsolul fiecărei pagini sau din butonul de mai jos. Retragerea nu
              afectează legalitatea prelucrării făcute înainte de ea. Când retragi acordul pentru analiză, ștergem
              cookie-urile Google Analytics și reîncărcăm pagina ca să oprim colectarea.
            </p>
            <p>
              Îți cerem din nou acordul <strong>după 12 luni</strong> sau mai devreme, <strong>dacă se schimbă lista
              de cookie-uri</strong>. Poți șterge oricând cookie-urile și din setările browserului.
            </p>
          </>
        ),
      },
      {
        id: "dovada",
        title: "8. Dovada consimțământului",
        body: (
          <p>
            Alegerea ta se salvează în browser, în cookie-ul <code>{CONSENT_COOKIE_NAME}</code>, împreună cu un
            identificator anonim, data și ora alegerii, versiunea listei de cookie-uri și categoriile acceptate. Îți
            arătăm aceste date mai jos. Dacă ne contactezi în legătură cu consimțământul, poți folosi identificatorul.
          </p>
        ),
      },
      {
        id: "minori",
        title: "9. Minori",
        body: (
          <p>
            Comunitatea noastră include tineri sub 18 ani. Cookie-urile opționale nu sunt necesare pentru a folosi
            site-ul. Dacă ai sub 16 ani, te rugăm să alegi împreună cu un părinte sau tutore, sau să apeși „Refuz
            toate”. Nu folosim cookie-uri pentru profilarea minorilor.
          </p>
        ),
      },
      {
        id: "drepturi",
        title: "10. Drepturile tale",
        body: (
          <>
            <p>
              Conform GDPR (art. 15–22), ai dreptul de acces, rectificare, ștergere, restricționare, portabilitate și
              opoziție, plus dreptul de a-ți retrage oricând consimțământul (art. 7 alin. (3)). Pentru exercitarea lor
              scrie-ne la {mail}. Îți răspundem în cel mult o lună.
            </p>
            <p>
              Ai dreptul să depui o plângere la Autoritatea Națională de Supraveghere a Prelucrării Datelor cu Caracter
              Personal (ANSPDCP), B-dul G-ral. Gheorghe Magheru nr. 28–30, Sector 1, București,{" "}
              <a href="https://www.dataprotection.ro" target="_blank" rel="noopener noreferrer">
                www.dataprotection.ro
              </a>
              .
            </p>
          </>
        ),
      },
      {
        id: "modificari",
        title: "11. Modificări",
        body: (
          <p>
            Actualizăm această politică ori de câte ori schimbăm cookie-urile folosite. Data și versiunea de sus arată
            ultima modificare. Când lista de cookie-uri se schimbă, îți cerem din nou acordul.
          </p>
        ),
      },
    ],
    yourChoice: "Alegerea ta curentă",
    noChoice: "Nu ai făcut încă o alegere pe acest dispozitiv. Doar cookie-urile strict necesare sunt active.",
    choiceLabels: {
      id: "ID consimțământ",
      date: "Prima alegere",
      updated: "Ultima modificare",
      revision: "Versiune listă cookie-uri",
      categories: "Categorii acceptate",
    },
    categoryNames: { necessary: "strict necesare", analytics: "analiză", marketing: "marketing" },
    settingsBtn: "Setări cookies",
    switchLang: "English version",
  },
  en: {
    title: "Cookie policy",
    intro:
      "This policy explains which cookies and similar technologies oradeamusiclab.org uses, why, for how long, and how you can give or withdraw consent.",
    updated: "Last updated",
    version: "Cookie list version",
    tableHeaders: ["Name", "Provider", "Purpose", "Duration", "Type"],
    necessaryRows: [
      {
        name: CONSENT_COOKIE_NAME,
        provider: "Oradea Music Lab",
        purpose: "Stores your choice and the proof of consent (anonymous ID, date, version, categories)",
        duration: "12 months",
        type: "First-party cookie",
      },
      {
        name: "oml-intro-shown",
        provider: "Oradea Music Lab",
        purpose: "The intro animation plays only once per visit",
        duration: "Until you close the tab",
        type: "Session storage",
      },
    ],
    analyticsRows: [
      {
        name: "_ga",
        provider: "Google Ireland Ltd.",
        purpose: "Distinguishes unique visitors, for statistics",
        duration: "13 months",
        type: "Third-party cookie, set on our domain",
      },
      {
        name: `_ga_${GA_MEASUREMENT_ID.replace("G-", "")}`,
        provider: "Google Ireland Ltd.",
        purpose: "Keeps session state for statistics",
        duration: "13 months",
        type: "Third-party cookie, set on our domain",
      },
    ],
    sections: [
      {
        id: "operator",
        title: "1. Who we are",
        body: (
          <>
            <p>
              The data controller is <strong>Asociația Oradea Music Lab</strong> (Oradea Music Lab Association), tax ID
              54592076, registered in the Register of Associations and Foundations under no. 30/A/15.04.2026, with its
              registered office at str. Evreilor Deportați nr. 4A, sc. A, parter, ap. 6, Oradea, Bihor, Romania.
            </p>
            <p>For any question about cookies or your data, write to us at {mail}.</p>
          </>
        ),
      },
      {
        id: "ce-sunt",
        title: "2. What cookies are",
        body: (
          <p>
            Cookies are small text files a website stores in your browser. Similar technologies, such as the browser’s
            local or session storage, work in a similar way. In this policy we call all of them “cookies”.
          </p>
        ),
      },
      {
        id: "temei",
        title: "3. Legal basis",
        body: (
          <>
            <p>
              Under Article 4(5) of Romanian Law no. 506/2004 and Article 5(3) of Directive 2002/58/EC, we use cookies
              that are not strictly necessary <strong>only with your prior consent</strong>. Processing the data they
              collect relies on consent under Articles 6(1)(a) and 7 of Regulation (EU) 2016/679 (GDPR).
            </p>
            <p>
              Strictly necessary cookies are exempt from consent under the same law, because without them we cannot
              provide the service you requested, including remembering your cookie choice.
            </p>
          </>
        ),
      },
      {
        id: "categorii",
        title: "4. Cookies we use",
        body: (
          <>
            <h3>Strictly necessary (always active)</h3>
            <p>Keep the site working and remember your choice. They do not track you and cannot be switched off.</p>
            <CookieTableSlot kind="necessary" />
            <h3>Analytics (off by default)</h3>
            <p>
              We use Google Analytics 4 to see, in aggregate, how many people visit and which pages they read. Google’s
              script loads <strong>only after you accept</strong> this category. We shortened the cookie lifetime to
              13 months (Google’s default is 2 years).
            </p>
            <CookieTableSlot kind="analytics" />
            <h3>Marketing (off by default)</h3>
            <p>
              Covers third-party embedded content: YouTube videos (Google), Instagram posts (Meta) and Spotify players.
              These may set their own cookies, on their own domains, under their own policies. Until you accept, you see
              a placeholder with a direct link to the content instead. This category also covers Google advertising
              signals (Consent Mode). <strong>We currently use no advertising pixels</strong> and do no advertising
              profiling.
            </p>
          </>
        ),
      },
      {
        id: "consent-mode",
        title: "5. Google Consent Mode v2",
        body: (
          <p>
            On every page load, all Google consent signals (analytics, ad storage, ad user data, ad personalisation)
            start as <em>“denied”</em>. They change only for the categories you explicitly accept. Until then, nothing
            is sent to Google.
          </p>
        ),
      },
      {
        id: "transfer",
        title: "6. Third parties and transfers outside the EU",
        body: (
          <>
            <p>
              Google Analytics is provided by Google Ireland Ltd. Data may be transferred to Google LLC (USA), which
              participates in the EU-U.S. Data Privacy Framework, recognised by the European Commission’s adequacy
              decision of 10 July 2023.
            </p>
            <p>
              The site’s fonts and the consent tool are hosted by us, not loaded from external servers. Payment and
              donation links take you to Stripe’s website, where Stripe’s policy applies.
            </p>
          </>
        ),
      },
      {
        id: "acord",
        title: "7. How to give or withdraw consent",
        body: (
          <>
            <p>
              On your first visit we show a banner with three options: “Accept all”, “Reject all” and “Customise”.
              Optional categories are never pre-ticked, and you can use the whole site without choosing.
            </p>
            <p>
              You can change or withdraw consent at any time, just as easily, via the <strong>“Cookie settings”</strong>{" "}
              link in the footer of every page (shown as “Setări cookies”) or the button below. Withdrawal does not
              affect processing carried out before it. When you withdraw analytics consent, we delete the Google
              Analytics cookies and reload the page to stop collection.
            </p>
            <p>
              We ask again <strong>after 12 months</strong>, or sooner <strong>if our cookie list changes</strong>. You
              can also delete cookies at any time in your browser settings.
            </p>
          </>
        ),
      },
      {
        id: "dovada",
        title: "8. Proof of consent",
        body: (
          <p>
            Your choice is saved in your browser, in the <code>{CONSENT_COOKIE_NAME}</code> cookie, together with an
            anonymous identifier, the date and time of the choice, the cookie list version and the accepted categories.
            We show this record below. You can quote the identifier if you contact us about your consent.
          </p>
        ),
      },
      {
        id: "minori",
        title: "9. Minors",
        body: (
          <p>
            Our community includes young people under 18. Optional cookies are not needed to use the site. If you are
            under 16, please choose together with a parent or guardian, or press “Reject all”. We do not use cookies to
            profile minors.
          </p>
        ),
      },
      {
        id: "drepturi",
        title: "10. Your rights",
        body: (
          <>
            <p>
              Under the GDPR (Articles 15–22) you have the right of access, rectification, erasure, restriction,
              portability and objection, and the right to withdraw consent at any time (Article 7(3)). To exercise them,
              write to {mail}. We reply within one month.
            </p>
            <p>
              You have the right to lodge a complaint with the Romanian National Supervisory Authority for Personal Data
              Processing (ANSPDCP), B-dul G-ral. Gheorghe Magheru nr. 28–30, Sector 1, Bucharest,{" "}
              <a href="https://www.dataprotection.ro" target="_blank" rel="noopener noreferrer">
                www.dataprotection.ro
              </a>
              , or with the supervisory authority in your EU country of residence.
            </p>
          </>
        ),
      },
      {
        id: "modificari",
        title: "11. Changes",
        body: (
          <p>
            We update this policy whenever we change the cookies we use. The date and version at the top show the latest
            change. When the cookie list changes, we ask for your consent again.
          </p>
        ),
      },
    ],
    yourChoice: "Your current choice",
    noChoice: "You have not made a choice on this device yet. Only strictly necessary cookies are active.",
    choiceLabels: {
      id: "Consent ID",
      date: "First choice",
      updated: "Last change",
      revision: "Cookie list version",
      categories: "Accepted categories",
    },
    categoryNames: { necessary: "strictly necessary", analytics: "analytics", marketing: "marketing" },
    settingsBtn: "Cookie settings",
    switchLang: "Versiunea în română",
  },
};

// Tabelul ia limba din context, ca să poată fi plasat direct în textul secțiunilor de mai sus.
const LangContext = createContext<Lang>("ro");

function CookieTableSlot({ kind }: { kind: "necessary" | "analytics" }) {
  const c = content[useContext(LangContext)];
  const rows = kind === "necessary" ? c.necessaryRows : c.analyticsRows;
  return (
    <div className="not-prose my-4 overflow-x-auto rounded-xl border border-border">
      <table className="w-full min-w-[560px] text-left text-sm">
        <thead className="bg-muted">
          <tr>
            {c.tableHeaders.map((h) => (
              <th key={h} scope="col" className="px-3 py-2 font-semibold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.name} className="border-t border-border align-top">
              <td className="px-3 py-2 font-mono text-xs">{r.name}</td>
              <td className="px-3 py-2">{r.provider}</td>
              <td className="px-3 py-2">{r.purpose}</td>
              <td className="px-3 py-2 whitespace-nowrap">{r.duration}</td>
              <td className="px-3 py-2">{r.type}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const CookiePolicy = () => {
  const [params] = useSearchParams();
  const lang: Lang = params.get("lang") === "en" ? "en" : "ro";
  const c = content[lang];
  const record = useConsentRecord();

  return (
    <Layout>
      <LangContext.Provider value={lang}>
      <section className="pt-32 md:pt-40 pb-16 md:pb-24">
        <div className="container mx-auto px-4">
          <article lang={lang} className="max-w-3xl mx-auto bg-white/95 rounded-3xl shadow-lg p-6 md:p-10">
            <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
              <div className="flex items-center gap-3">
                <Cookie className="w-8 h-8 text-primary shrink-0" aria-hidden="true" />
                <h1 className="text-3xl md:text-4xl font-display font-bold">{c.title}</h1>
              </div>
              <Link
                to={lang === "ro" ? "?lang=en" : "?"}
                className="text-sm underline underline-offset-2 hover:text-primary"
                hrefLang={lang === "ro" ? "en" : "ro"}
              >
                {c.switchLang}
              </Link>
            </div>

            <p className="text-sm text-muted-foreground mb-6">
              {c.updated}: {formatDate(POLICY_LAST_UPDATED, lang)} · {c.version}: {CONSENT_REVISION}
            </p>
            <p className="text-lg mb-8">{c.intro}</p>

            {/* Alegerea curentă + dovada consimțământului, cu buton de modificare/retragere */}
            <aside className="mb-10 rounded-2xl border-2 border-primary/30 bg-primary/5 p-5">
              <h2 className="font-display font-semibold text-lg mb-3">{c.yourChoice}</h2>
              {record ? (
                <dl className="grid grid-cols-1 sm:grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm mb-4">
                  <dt className="text-muted-foreground">{c.choiceLabels.categories}</dt>
                  <dd className="font-medium">
                    {record.categories.map((cat) => c.categoryNames[cat] ?? cat).join(", ")}
                  </dd>
                  <dt className="text-muted-foreground">{c.choiceLabels.date}</dt>
                  <dd>{formatDateTime(record.consentTimestamp, lang)}</dd>
                  <dt className="text-muted-foreground">{c.choiceLabels.updated}</dt>
                  <dd>{formatDateTime(record.lastConsentTimestamp, lang)}</dd>
                  <dt className="text-muted-foreground">{c.choiceLabels.revision}</dt>
                  <dd>{record.revision}</dd>
                  <dt className="text-muted-foreground">{c.choiceLabels.id}</dt>
                  <dd className="font-mono text-xs break-all">{record.consentId}</dd>
                </dl>
              ) : (
                <p className="text-sm mb-4">{c.noChoice}</p>
              )}
              <Button onClick={openCookieSettings} className="font-semibold text-foreground">
                <Settings className="w-4 h-4 mr-2" aria-hidden="true" />
                {c.settingsBtn}
              </Button>
            </aside>

            <div className="prose prose-neutral max-w-none prose-headings:font-display prose-a:text-foreground prose-a:underline-offset-2 hover:prose-a:text-primary prose-h3:text-lg">
              {c.sections.map((s) => (
                <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`}>
                  <h2 id={`${s.id}-title`} className="text-xl md:text-2xl">
                    {s.title}
                  </h2>
                  {s.body}
                </section>
              ))}
            </div>
          </article>
        </div>
      </section>
      </LangContext.Provider>
    </Layout>
  );
};

export default CookiePolicy;
