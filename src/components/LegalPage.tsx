import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import type { LucideIcon } from "lucide-react";
import Layout from "@/components/Layout";
import type { LegalLang, LegalSection } from "@/lib/legal";

// Cadrul comun pentru paginile juridice (Politica de cookies, Politica de confidențialitate):
// card alb lizibil peste fundalul animat, titlu cu iconiță, comutator RO/EN prin `?lang=en`,
// secțiuni numerotate cu ancore (#id) și tipografie `prose`. Utilitarele sunt în src/lib/legal.ts.

interface LegalPageProps {
  lang: LegalLang;
  icon: LucideIcon;
  title: string;
  /** Linie mică sub titlu (ex. data ultimei actualizări). */
  meta: ReactNode;
  intro: string;
  /** Conținut afișat între introducere și secțiuni (ex. alegerea curentă privind cookie-urile). */
  aside?: ReactNode;
  sections: LegalSection[];
}

const LegalPage = ({ lang, icon: Icon, title, meta, intro, aside, sections }: LegalPageProps) => (
  <Layout>
    <section className="pt-32 md:pt-40 pb-16 md:pb-24">
      <div className="container mx-auto px-4">
        <article lang={lang} className="max-w-3xl mx-auto bg-white/95 rounded-3xl shadow-lg p-6 md:p-10">
          <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <Icon className="w-8 h-8 text-primary shrink-0" aria-hidden="true" />
              <h1 className="text-3xl md:text-4xl font-display font-bold">{title}</h1>
            </div>
            <Link
              to={lang === "ro" ? "?lang=en" : "?"}
              className="text-sm underline underline-offset-2 hover:text-primary"
              hrefLang={lang === "ro" ? "en" : "ro"}
            >
              {lang === "ro" ? "English version" : "Versiunea în română"}
            </Link>
          </div>

          <p className="text-sm text-muted-foreground mb-6">{meta}</p>
          <p className="text-lg mb-8">{intro}</p>

          {aside}

          <div className="prose prose-neutral max-w-none prose-headings:font-display prose-a:text-foreground prose-a:underline-offset-2 hover:prose-a:text-primary prose-h3:text-lg">
            {sections.map((s) => (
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
  </Layout>
);

export default LegalPage;
