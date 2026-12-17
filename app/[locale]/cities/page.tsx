import { getTranslations, setRequestLocale } from "next-intl/server";
import { getPageMetadata } from "@/lib/get-page-metadata";
import { PageBreadcrumb } from "@/lib/page-seo";
import { CitiesPageContent } from "@/components/sections/cities/CitiesPageContent";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps) {
  const { locale } = await params;
  return getPageMetadata(locale, "pages.cities", "/cities");
}

export default async function CitiesPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "pages.cities.meta" });

  return (
    <>
      <PageBreadcrumb locale={locale} name={t("title")} path="/cities" />
      <CitiesPageContent locale={locale} />
    </>
  );
}
