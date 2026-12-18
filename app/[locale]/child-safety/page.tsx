import { getTranslations } from "next-intl/server";
import { getLegalMetadata } from "@/lib/get-page-metadata";
import { buildLegalPageProps } from "@/lib/legal";
import { PageBreadcrumb } from "@/lib/page-seo";
import { LegalLayout } from "@/components/layout/LegalLayout";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps) {
  const { locale } = await params;
  return getLegalMetadata(locale, "childSafety", "/child-safety");
}

export default async function ChildSafetyPage({ params }: PageProps) {
  const { locale } = await params;
  const document = await buildLegalPageProps(locale, "childSafety");
  const t = await getTranslations({ locale, namespace: "pages.legal.childSafety.meta" });

  return (
    <>
      <PageBreadcrumb locale={locale} name={t("title")} path="/child-safety" />
      <LegalLayout {...document} locale={locale} />
    </>
  );
}
