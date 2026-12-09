import type { ReactNode } from "react";
import { useSearchParams } from "react-router-dom";

// Utilitare pentru paginile juridice (vezi src/components/LegalPage.tsx).

export const PRIVACY_POLICY_PATH = "/politica-confidentialitate";

export type LegalLang = "ro" | "en";

export interface LegalSection {
  id: string;
  title: string;
  body: ReactNode;
}

/** Limba paginii, din `?lang=en` (implicit română). */
export const useLegalLang = (): LegalLang => {
  const [params] = useSearchParams();
  return params.get("lang") === "en" ? "en" : "ro";
};

export const formatLegalDate = (iso: string, lang: LegalLang) =>
  new Intl.DateTimeFormat(lang === "ro" ? "ro-RO" : "en-GB", { dateStyle: "long" }).format(new Date(iso));
