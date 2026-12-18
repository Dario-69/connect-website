import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { createMetadata } from "@/lib/metadata";

/** Lit `{namespace}.meta.title` et `{namespace}.meta.description`. */
export async function getPageMetadata(
  locale: string,
  namespace: string,
  path: string,
): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: `${namespace}.meta` });

  return createMetadata({
    title: t("title"),
    description: t("description"),
    locale: locale as Locale,
    path,
  });
}

export async function getLegalMetadata(
  locale: string,
  pageKey: "mentions" | "privacy" | "terms" | "childSafety",
  path: string,
): Promise<Metadata> {
  return getPageMetadata(locale, `pages.legal.${pageKey}`, path);
}
