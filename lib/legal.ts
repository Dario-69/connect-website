import { setRequestLocale } from "next-intl/server";
import type { LegalDocument, LegalPageKey } from "@/types/legal";
import privacyFr from "@/content/legal/fr/privacy.json";
import privacyEn from "@/content/legal/en/privacy.json";
import termsFr from "@/content/legal/fr/terms.json";
import termsEn from "@/content/legal/en/terms.json";
import noticeFr from "@/content/legal/fr/legal-notice.json";
import noticeEn from "@/content/legal/en/legal-notice.json";

/** Textes légaux v3, un fichier par page et par langue dans `content/legal`. */
const LEGAL_DOCUMENTS: Record<
  "fr" | "en",
  Record<LegalPageKey, LegalDocument>
> = {
  fr: { privacy: privacyFr, terms: termsFr, mentions: noticeFr },
  en: { privacy: privacyEn, terms: termsEn, mentions: noticeEn },
};

export async function buildLegalPageProps(
  locale: string,
  pageKey: LegalPageKey,
): Promise<LegalDocument & { current: LegalPageKey }> {
  setRequestLocale(locale);
  return {
    ...LEGAL_DOCUMENTS[locale === "en" ? "en" : "fr"][pageKey],
    current: pageKey,
  };
}
