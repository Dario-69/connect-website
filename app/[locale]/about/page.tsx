import { getTranslations, setRequestLocale } from "next-intl/server";
import { getPageMetadata } from "@/lib/get-page-metadata";
import { PageBreadcrumb } from "@/lib/page-seo";
import { AboutPageContent } from "@/components/sections/about/AboutPageContent";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps) {
  const { locale } = await params;
  return getPageMetadata(locale, "pages.about", "/about");
}

export default async function AboutPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "pages.about.meta" });

  return (
    <>
      <PageBreadcrumb locale={locale} name={t("title")} path="/about" />
      <AboutPageContent locale={locale} />
    </>
  );
}
