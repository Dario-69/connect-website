import { getTranslations, setRequestLocale } from "next-intl/server";
import { JsonLd } from "@/components/seo/JsonLd";
import { getPageMetadata } from "@/lib/get-page-metadata";
import { PageBreadcrumb } from "@/lib/page-seo";
import { howToGraph } from "@/lib/structured-data";
import { DeleteAccountPageContent } from "@/components/sections/delete-account/DeleteAccountPageContent";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps) {
  const { locale } = await params;
  return getPageMetadata(locale, "pages.deleteAccount", "/delete-account");
}

export default async function DeleteAccountPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "pages.deleteAccount" });

  return (
    <>
      <PageBreadcrumb locale={locale} name={t("meta.title")} path="/delete-account" />
      <JsonLd data={howToGraph(t("hero.title"), t.raw("steps") as string[])} />
      <DeleteAccountPageContent locale={locale} />
    </>
  );
}
