import { getTranslations } from "next-intl/server";
import { getLegalMetadata } from "@/lib/get-page-metadata";
import { buildLegalPageProps } from "@/lib/legal";
import { PageBreadcrumb } from "@/lib/page-seo";
import { LegalLayout } from "@/components/layout/LegalLayout";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps) {
  const { locale } = await params;
  return getLegalMetadata(locale, "mentions", "/legal-notice");
}

export default async function LegalNoticePage({ params }: PageProps) {
  const { locale } = await params;
  const document = await buildLegalPageProps(locale, "mentions");
  const t = await getTranslations({ locale, namespace: "pages.legal.mentions.meta" });

  return (
    <>
      <PageBreadcrumb locale={locale} name={t("title")} path="/legal-notice" />
      <LegalLayout {...document} locale={locale} />
    </>
  );
}
