import { getTranslations } from "next-intl/server";
import { JsonLd } from "@/components/seo/JsonLd";
import type { Locale } from "@/i18n/routing";
import { breadcrumbGraph } from "@/lib/structured-data";

/** Fil d'Ariane schema.org : Accueil › page. */
export async function PageBreadcrumb({
  locale,
  name,
  path,
}: {
  locale: string;
  name: string;
  path: string;
}) {
  const t = await getTranslations({ locale, namespace: "common" });
  return (
    <JsonLd
      data={breadcrumbGraph(locale as Locale, [
        { name: t("breadcrumbHome"), path: "" },
        { name, path },
      ])}
    />
  );
}
