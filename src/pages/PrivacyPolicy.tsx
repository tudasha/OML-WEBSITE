import { createContext, useContext, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ShieldCheck } from "lucide-react";
import LegalPage from "@/components/LegalPage";
import { formatLegalDate, useLegalLang, type LegalLang, type LegalSection } from "@/lib/legal";
import { COOKIE_POLICY_PATH } from "@/lib/consent/constants";

// Politica de confidențialitate (RO + EN) — nota de informare cerută de GDPR art. 13–14.
// Descrie EXACT ce fac sistemele OML (site, formularul /inregistrare, backend-ul
// event-checkin-app, aplicația de check-in). Dacă se schimbă ce date colectăm, unde le ținem sau
// cât le păstrăm, actualizează textul AICI și PRIVACY_POLICY_UPDATED.
//
// Decizii ale asociației reflectate aici (2026-12-09): datele de înscriere se păstrează până la
// deschiderea înscrierilor pentru ediția următoare; serverul/baza de date sunt la Render în SUA;
// acordul foto/video e obligatoriu pentru înscriere; codurile QR se generează pe serverul nostru.

const PRIVACY_POLICY_UPDATED = "2026-12-09";
const EMAIL = "contact@oradeamusiclab.org";

const LangContext = createContext<LegalLang>("ro");

const mail = <a href={`mailto:${EMAIL}`}>{EMAIL}</a>;

const activityLabels = {
  ro: { data: "Ce date", purpose: "De ce", basis: "Temeiul legal", retention: "Cât timp" },
  en: { data: "What data", purpose: "Why", basis: "Legal basis", retention: "How long" },
};

/** Fișa unei activități de prelucrare: date, scop, temei, durată (GDPR art. 13 alin. (1)–(2)). */
function Activity(props: { title: string; data: ReactNode; purpose: ReactNode; basis: ReactNode; retention: ReactNode }) {
  const l = activityLabels[useContext(LangContext)];
  return (
    <div className="not-prose my-6 rounded-2xl border border-border bg-cream/60 p-5">
      <h3 className="font-display font-semibold text-lg mb-3">{props.title}</h3>
      <dl className="grid grid-cols-1 sm:grid-cols-[8rem_1fr] gap-x-4 gap-y-2 text-sm leading-relaxed">
        <dt className="font-semibold">{l.data}</dt>
        <dd>{props.data}</dd>
        <dt className="font-semibold">{l.purpose}</dt>
        <dd>{props.purpose}</dd>
        <dt className="font-semibold">{l.basis}</dt>
        <dd>{props.basis}</dd>
        <dt className="font-semibold">{l.retention}</dt>
        <dd>{props.retention}</dd>
      </dl>
    </div>
  );
}

const content: Record<LegalLang, { title: string; updated: string; intro: string; sections: LegalSection[] }> = {
  ro: {
    title: "Politica de confidențialitate",
    updated: "Ultima actualizare",
    intro:
      "Această politică explică ce date personale prelucrează Asociația Oradea Music Lab, de ce, pe ce temei, cât timp le păstrăm, cu cine le împărtășim și ce drepturi ai.",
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
            <p>
              Pentru orice întrebare despre datele tale ne poți scrie la {mail}. Despre cookie-uri găsești detalii în{" "}
              <Link to={COOKIE_POLICY_PATH}>Politica de cookies</Link>.
            </p>
          </>
        ),
      },
      {
        id: "date",
        title: "2. Ce date prelucrăm și de ce",
        body: (
          <>
            <Activity
              title="Înscrierea la evenimente"
              data={
                <>
                  Numele, vârsta (și dacă ai peste 18 ani), adresa de email, de unde ai aflat de noi, restricțiile
                  alimentare sau alergiile pe care ni le spui, confirmarea acordului unui părinte sau tutore (pentru
                  minori), acordul pentru foto/video, codul QR al biletului, data înscrierii, dacă ai plătit sau donat
                  și dacă ai intrat la eveniment. Emailul, sursa și restricțiile alimentare sunt opționale.
                </>
              }
              purpose="Organizarea serii, trimiterea biletului pe email, verificarea biletului la intrare, siguranța participanților (de exemplu alergiile, pentru mâncarea oferită) și respectarea regulilor pentru minori. Echipa poate exporta lista participanților (PDF) doar pentru organizarea evenimentului."
              basis={
                <>
                  Consimțământul tău, exprimat în formular (art. 6 alin. (1) lit. a) GDPR). Pentru informațiile despre
                  alergii, care sunt date privind sănătatea, consimțământul tău explicit (art. 9 alin. (2) lit. a)
                  GDPR).
                </>
              }
              retention="Până la deschiderea înscrierilor pentru ediția următoare, de regulă câteva luni. Atunci ștergem toate înscrierile ediției precedente, inclusiv eventualele exporturi PDF."
            />
            <Activity
              title="Fotografii și filmări la evenimente"
              data="Imaginea și vocea ta, dacă apari în fotografiile sau filmările făcute la eveniment."
              purpose="Promovarea și documentarea activității OML: pe site, pe rețelele noastre sociale (de exemplu Instagram) și în materialele asociației."
              basis={
                <>
                  Consimțământul tău, exprimat în formularul de înscriere. În prezent, acest acord este o condiție
                  pentru înscriere. Ne poți cere oricând să nu mai publicăm sau să eliminăm imaginile în care apari.
                </>
              }
              retention="Materialele publicate rămân în arhiva evenimentelor până ne ceri eliminarea lor. Le ștergem din canalele noastre, dar nu putem controla copiile distribuite deja de alte persoane."
            />
            <Activity
              title="Donații și plăți"
              data="Confirmarea că plata asociată înscrierii tale s-a efectuat. Datele cardului le introduci direct la Stripe; noi nu le vedem și nu le stocăm."
              purpose="Să știm cine a plătit sau a donat, iar asociația să își țină evidența financiară."
              basis={
                <>
                  Efectuarea plății sau a donației pe care ai cerut-o (art. 6 alin. (1) lit. b) GDPR) și obligațiile
                  legale financiar-contabile (art. 6 alin. (1) lit. c) GDPR). Stripe prelucrează datele de plată ca
                  operator independent, conform{" "}
                  <a href="https://stripe.com/privacy" target="_blank" rel="noopener noreferrer">
                    politicii Stripe
                  </a>
                  .
                </>
              }
              retention="Mențiunea „plătit” se șterge odată cu înscrierea. Documentele financiar-contabile se păstrează cât prevede legislația financiar-contabilă."
            />
            <Activity
              title="Mesajele pe care ni le trimiți"
              data="Adresa de email, numele și conținutul mesajului. Formularul de contact de pe site deschide aplicația ta de email; site-ul nu salvează mesajul."
              purpose="Să îți răspundem."
              basis="Interesul nostru legitim de a răspunde celor care ne scriu (art. 6 alin. (1) lit. f) GDPR)."
              retention="Cât durează discuția și cât e nevoie ca să o putem urmări ulterior, apoi ștergem mesajele."
            />
            <Activity
              title="Vizitarea site-ului"
              data={
                <>
                  Date tehnice despre cereri (adresa IP, browserul, pagina accesată, ora), înregistrate automat de
                  furnizorul de găzduire. Cu acordul tău, statistici Google Analytics; vezi{" "}
                  <Link to={COOKIE_POLICY_PATH}>Politica de cookies</Link>. Dovada alegerii tale privind cookie-urile
                  (ID anonim, dată, versiune, categorii), fără adresa IP.
                </>
              }
              purpose="Funcționarea și securitatea site-ului; statistici de vizitare (doar cu acord); demonstrarea consimțământului privind cookie-urile."
              basis="Interesul legitim de a ține site-ul funcțional și sigur (art. 6 alin. (1) lit. f) GDPR); consimțământul, pentru statistici; obligația legală de a putea demonstra consimțământul (art. 7 alin. (1) GDPR)."
              retention="Jurnalele tehnice: perioada scurtă stabilită de furnizorul de găzduire. Dovada consimțământului: cel mult 3 ani, apoi se șterge automat."
            />
          </>
        ),
      },
      {
        id: "destinatari",
        title: "3. Cine are acces la date",
        body: (
          <>
            <ul>
              <li>
                <strong>Echipa OML</strong>, adică organizatorii care se ocupă de înscrieri și de intrare, doar cât le
                trebuie pentru asta, prin aplicația de check-in protejată.
              </li>
              <li>
                <strong>Render Services, Inc.</strong> (SUA) găzduiește site-ul, serverul de înscrieri și baza de date,
                ca persoană împuternicită care acționează doar la instrucțiunile noastre.
              </li>
              <li>
                <strong>Google</strong>: prin Gmail trimitem emailurile cu biletul; Google Analytics rulează doar dacă
                accepți cookie-urile de analiză.
              </li>
              <li>
                <strong>Stripe</strong> procesează plățile și donațiile, ca operator independent.
              </li>
              <li>
                <strong>Rețelele sociale</strong> (de exemplu Instagram), unde publicăm fotografii de la evenimente,
                care devin astfel publice.
              </li>
            </ul>
            <p>
              Codurile QR ale biletelor le generăm pe serverul nostru, fără servicii externe. Nu vindem date personale
              și nu le folosim pentru publicitate.
            </p>
          </>
        ),
      },
      {
        id: "transfer",
        title: "4. Transferuri în afara Uniunii Europene",
        body: (
          <p>
            Serverul de înscrieri și baza de date sunt găzduite de Render pe servere din Statele Unite, așa că datele
            de înscriere ajung în SUA. Render este certificată în cadrul EU-U.S. Data Privacy Framework (din 6 ianuarie
            2025), recunoscut de Comisia Europeană prin decizia de adecvare din 10 iulie 2023, iar acordul său de
            prelucrare a datelor include și clauzele contractuale standard ale UE. Google LLC participă la același
            cadru.
          </p>
        ),
      },
      {
        id: "minori",
        title: "5. Minori",
        body: (
          <p>
            Comunitatea noastră include tineri sub 18 ani. Participanților sub 18 ani le cerem declarația de
            consimțământ semnată de un părinte sau tutore legal; în formular, ei confirmă dacă declarația a fost
            semnată. Colectăm doar datele de care avem nevoie pentru eveniment. Părinții și tutorii pot exercita
            drepturile de mai jos în numele copilului.
          </p>
        ),
      },
      {
        id: "securitate",
        title: "6. Cum protejăm datele",
        body: (
          <p>
            Toate conexiunile la site și la server sunt criptate (HTTPS). Lista participanților poate fi văzută doar
            prin aplicația echipei, care folosește o cheie de acces secretă. Exporturile PDF sunt marcate
            confidențiale și se șterg odată cu restul datelor ediției.
          </p>
        ),
      },
      {
        id: "drepturi",
        title: "7. Drepturile tale",
        body: (
          <>
            <p>Conform GDPR ai dreptul:</p>
            <ul>
              <li>să afli ce date avem despre tine și să primești o copie (art. 15);</li>
              <li>să ne ceri să corectăm datele greșite (art. 16);</li>
              <li>să ne ceri să ștergem datele (art. 17);</li>
              <li>să ne ceri să restricționăm prelucrarea (art. 18);</li>
              <li>să primești datele într-un format structurat (portabilitate, art. 20);</li>
              <li>să te opui prelucrării bazate pe interesul nostru legitim (art. 21);</li>
              <li>
                să îți retragi oricând consimțământul, fără să afectezi prelucrarea făcută înainte de retragere (art. 7
                alin. (3)).
              </li>
            </ul>
            <p>
              Scrie-ne la {mail}. Îți răspundem în cel mult o lună; în cazuri complexe termenul se poate prelungi cu
              încă două luni, cu anunțarea ta. Putem să îți cerem informații pentru a confirma că cererea vine de la
              tine.
            </p>
            <p>
              Ai dreptul să depui o plângere la Autoritatea Națională de Supraveghere a Prelucrării Datelor cu Caracter
              Personal (ANSPDCP), B-dul G-ral. Gheorghe Magheru nr. 28–30, Sector 1, București, cod poștal 010336,{" "}
              <a href="mailto:anspdcp@dataprotection.ro">anspdcp@dataprotection.ro</a>,{" "}
              <a href="https://www.dataprotection.ro" target="_blank" rel="noopener noreferrer">
                www.dataprotection.ro
              </a>
              .
            </p>
          </>
        ),
      },
      {
        id: "obligatoriu",
        title: "8. Ești obligat să ne dai datele?",
        body: (
          <p>
            Nu, dar fără nume și vârstă nu te putem înscrie, iar fără adresa de email nu îți putem trimite biletul.
            Celelalte câmpuri sunt opționale. Nu luăm decizii automate și nu facem profilare.
          </p>
        ),
      },
      {
        id: "modificari",
        title: "9. Modificări",
        body: (
          <p>
            Actualizăm această politică atunci când se schimbă ce date prelucrăm sau cum le prelucrăm. Data de sus
            arată ultima modificare.
          </p>
        ),
      },
    ],
  },
  en: {
    title: "Privacy policy",
    updated: "Last updated",
    intro:
      "This policy explains which personal data the Oradea Music Lab Association processes, why, on what legal basis, how long we keep it, who we share it with and what rights you have.",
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
            <p>
              For any question about your data, write to us at {mail}. Details on cookies are in our{" "}
              <Link to={`${COOKIE_POLICY_PATH}?lang=en`}>Cookie policy</Link>.
            </p>
          </>
        ),
      },
      {
        id: "date",
        title: "2. What data we process and why",
        body: (
          <>
            <Activity
              title="Event registration"
              data={
                <>
                  Your name, age (and whether you are over 18), email address, how you heard about us, any dietary
                  restrictions or allergies you tell us, confirmation of a parent’s or guardian’s consent (for minors),
                  your photo/video consent, your ticket QR code, registration date, whether you paid or donated, and
                  whether you entered the event. Email, source and dietary restrictions are optional.
                </>
              }
              purpose="Organising the evening, emailing your ticket, checking tickets at the door, participants’ safety (e.g. allergies, for the food we serve) and following the rules for minors. The team may export the attendee list (PDF) solely to organise the event."
              basis={
                <>
                  Your consent, given in the form (Article 6(1)(a) GDPR). For allergy information, which is health
                  data, your explicit consent (Article 9(2)(a) GDPR).
                </>
              }
              retention="Until registrations open for the next edition, usually a few months. At that point we delete all registrations of the previous edition, including any PDF exports."
            />
            <Activity
              title="Photos and videos at events"
              data="Your image and voice, if you appear in photos or videos taken at the event."
              purpose="Promoting and documenting OML’s activity: on our website, our social media (e.g. Instagram) and the association’s materials."
              basis={
                <>
                  Your consent, given in the registration form. This consent is currently a condition of registering.
                  You can ask us at any time to stop publishing, or to remove, images of you.
                </>
              }
              retention="Published material stays in our event archive until you ask us to remove it. We delete it from our own channels but cannot control copies other people have already shared."
            />
            <Activity
              title="Donations and payments"
              data="Confirmation that the payment linked to your registration went through. You enter card details directly with Stripe; we never see or store them."
              purpose="Knowing who paid or donated, and keeping the association’s financial records."
              basis={
                <>
                  Carrying out the payment or donation you requested (Article 6(1)(b) GDPR) and our legal accounting
                  obligations (Article 6(1)(c) GDPR). Stripe processes payment data as an independent controller,
                  under{" "}
                  <a href="https://stripe.com/privacy" target="_blank" rel="noopener noreferrer">
                    Stripe’s privacy policy
                  </a>
                  .
                </>
              }
              retention="The “paid” flag is deleted together with the registration. Accounting documents are kept for as long as accounting law requires."
            />
            <Activity
              title="Messages you send us"
              data="Your email address, name and the content of your message. The contact form on the site opens your own email app; the site does not store the message."
              purpose="Replying to you."
              basis="Our legitimate interest in replying to people who write to us (Article 6(1)(f) GDPR)."
              retention="For as long as the conversation lasts and as needed to follow up on it, then we delete the messages."
            />
            <Activity
              title="Visiting the website"
              data={
                <>
                  Technical request data (IP address, browser, page visited, time) logged automatically by our hosting
                  provider. With your consent, Google Analytics statistics; see our{" "}
                  <Link to={`${COOKIE_POLICY_PATH}?lang=en`}>Cookie policy</Link>. A record of your cookie choice
                  (anonymous ID, date, version, categories), without your IP address.
                </>
              }
              purpose="Running the site and keeping it secure; visitor statistics (only with consent); demonstrating cookie consent."
              basis="Our legitimate interest in keeping the site working and secure (Article 6(1)(f) GDPR); consent, for statistics; the legal obligation to be able to demonstrate consent (Article 7(1) GDPR)."
              retention="Technical logs: the short period set by the hosting provider. Consent records: at most 3 years, then deleted automatically."
            />
          </>
        ),
      },
      {
        id: "destinatari",
        title: "3. Who has access to the data",
        body: (
          <>
            <ul>
              <li>
                <strong>The OML team</strong>, meaning the organisers handling registrations and entry, only as far as
                they need to, through the protected check-in app.
              </li>
              <li>
                <strong>Render Services, Inc.</strong> (USA) hosts the website, the registration server and the
                database, as a processor acting only on our instructions.
              </li>
              <li>
                <strong>Google</strong>: we send ticket emails through Gmail; Google Analytics only runs if you accept
                analytics cookies.
              </li>
              <li>
                <strong>Stripe</strong> processes payments and donations, as an independent controller.
              </li>
              <li>
                <strong>Social networks</strong> (e.g. Instagram), where we publish event photos, which then become
                public.
              </li>
            </ul>
            <p>
              Ticket QR codes are generated on our own server, without external services. We do not sell personal data
              or use it for advertising.
            </p>
          </>
        ),
      },
      {
        id: "transfer",
        title: "4. Transfers outside the European Union",
        body: (
          <p>
            The registration server and database are hosted by Render on servers in the United States, so registration
            data is transferred to the USA. Render is certified under the EU-U.S. Data Privacy Framework (since 6
            January 2025), recognised by the European Commission’s adequacy decision of 10 July 2023, and its data
            processing addendum also includes the EU Standard Contractual Clauses. Google LLC participates in the same
            framework.
          </p>
        ),
      },
      {
        id: "minori",
        title: "5. Minors",
        body: (
          <p>
            Our community includes young people under 18. We ask participants under 18 for a consent declaration signed
            by a parent or legal guardian; in the form, they confirm whether it has been signed. We only collect the
            data we need for the event. Parents and guardians can exercise the rights below on the child’s behalf.
          </p>
        ),
      },
      {
        id: "securitate",
        title: "6. How we protect the data",
        body: (
          <p>
            All connections to the site and the server are encrypted (HTTPS). The attendee list can only be viewed
            through the team’s app, which uses a secret access key. PDF exports are marked confidential and are deleted
            together with the rest of the edition’s data.
          </p>
        ),
      },
      {
        id: "drepturi",
        title: "7. Your rights",
        body: (
          <>
            <p>Under the GDPR you have the right:</p>
            <ul>
              <li>to know what data we hold about you and get a copy (Article 15);</li>
              <li>to have incorrect data corrected (Article 16);</li>
              <li>to have your data erased (Article 17);</li>
              <li>to have processing restricted (Article 18);</li>
              <li>to receive your data in a structured format (portability, Article 20);</li>
              <li>to object to processing based on our legitimate interest (Article 21);</li>
              <li>
                to withdraw consent at any time, without affecting processing carried out before the withdrawal
                (Article 7(3)).
              </li>
            </ul>
            <p>
              Write to us at {mail}. We reply within one month; for complex requests this can be extended by two more
              months, and we will tell you if so. We may ask for information to confirm the request comes from you.
            </p>
            <p>
              You can lodge a complaint with the Romanian National Supervisory Authority for Personal Data Processing
              (ANSPDCP), B-dul G-ral. Gheorghe Magheru nr. 28–30, Sector 1, Bucharest 010336,{" "}
              <a href="mailto:anspdcp@dataprotection.ro">anspdcp@dataprotection.ro</a>,{" "}
              <a href="https://www.dataprotection.ro" target="_blank" rel="noopener noreferrer">
                www.dataprotection.ro
              </a>
              , or with the supervisory authority in your EU country of residence.
            </p>
          </>
        ),
      },
      {
        id: "obligatoriu",
        title: "8. Do you have to give us your data?",
        body: (
          <p>
            No, but without your name and age we cannot register you, and without an email address we cannot send your
            ticket. The other fields are optional. We make no automated decisions and do no profiling.
          </p>
        ),
      },
      {
        id: "modificari",
        title: "9. Changes",
        body: (
          <p>
            We update this policy whenever what we process, or how, changes. The date at the top shows the latest
            change.
          </p>
        ),
      },
    ],
  },
};

const PrivacyPolicy = () => {
  const lang = useLegalLang();
  const c = content[lang];
  return (
    <LangContext.Provider value={lang}>
      <LegalPage
        lang={lang}
        icon={ShieldCheck}
        title={c.title}
        meta={`${c.updated}: ${formatLegalDate(PRIVACY_POLICY_UPDATED, lang)}`}
        intro={c.intro}
        sections={c.sections}
      />
    </LangContext.Provider>
  );
};

export default PrivacyPolicy;
