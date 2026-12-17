import { getTranslations, setRequestLocale } from "next-intl/server";
import { JsonLd } from "@/components/seo/JsonLd";
import { getPageMetadata } from "@/lib/get-page-metadata";
import { PageBreadcrumb } from "@/lib/page-seo";
import { faqGraph } from "@/lib/structured-data";
import { HELP_GROUPS, HelpPageContent } from "@/components/sections/help/HelpPageContent";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps) {
  const { locale } = await params;
  return getPageMetadata(locale, "pages.help", "/help");
}

export default async function HelpPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "pages.help" });
  const items = HELP_GROUPS.flatMap((g) =>
    (t.raw(`groups.${g}.items`) as [string, string][]).map(([q, a]) => ({ q, a })),
  );

  return (
    <>
      <PageBreadcrumb locale={locale} name={t("meta.title")} path="/help" />
      <JsonLd data={faqGraph(items)} />
      <HelpPageContent locale={locale} />
    </>
  );
}
