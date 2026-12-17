import { getTranslations, setRequestLocale } from "next-intl/server";
import { getPageMetadata } from "@/lib/get-page-metadata";
import { PageBreadcrumb } from "@/lib/page-seo";
import { PressPageContent } from "@/components/sections/press/PressPageContent";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps) {
  const { locale } = await params;
  return getPageMetadata(locale, "pages.press", "/press");
}

export default async function PressPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "pages.press.meta" });

  return (
    <>
      <PageBreadcrumb locale={locale} name={t("title")} path="/press" />
      <PressPageContent locale={locale} />
    </>
  );
}
