import { getTranslations, setRequestLocale } from "next-intl/server";
import { getPageMetadata } from "@/lib/get-page-metadata";
import { PageBreadcrumb } from "@/lib/page-seo";
import { SafetyPageContent } from "@/components/sections/safety/SafetyPageContent";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps) {
  const { locale } = await params;
  return getPageMetadata(locale, "pages.safety", "/safety");
}

export default async function SafetyPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "pages.safety.meta" });

  return (
    <>
      <PageBreadcrumb locale={locale} name={t("title")} path="/safety" />
      <SafetyPageContent locale={locale} />
    </>
  );
}
