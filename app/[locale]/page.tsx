import { getTranslations, setRequestLocale } from "next-intl/server";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqGraph, howToGraph } from "@/lib/structured-data";
import { HeroSection } from "@/components/sections/home/HeroSection";
import { HowItWorksSection } from "@/components/sections/home/HowItWorksSection";
import { MoodsSection } from "@/components/sections/home/MoodsSection";
import { NotDatingSection } from "@/components/sections/home/NotDatingSection";
import { SafetySection } from "@/components/sections/home/SafetySection";
import { FriendsSection } from "@/components/sections/home/FriendsSection";
import { FaqSection } from "@/components/sections/home/FaqSection";
import { FinalCtaSection } from "@/components/sections/home/FinalCtaSection";
import { StickyDownloadBar } from "@/components/layout/StickyDownloadBar";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export default async function HomePage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "home" });
  const faqKeys = ["free", "where", "who", "noGroup", "cancel", "dating"] as const;
  const stepKeys = ["free", "group", "go"] as const;

  return (
    <>
      <JsonLd data={faqGraph(faqKeys.map((k) => ({ q: t(`faq.items.${k}.q`), a: t(`faq.items.${k}.a`) })))} />
      <JsonLd
        data={howToGraph(
          t("how.title"),
          stepKeys.map((k) => `${t(`how.steps.${k}.title`)}. ${t(`how.steps.${k}.text`)}`),
        )}
      />
      <HeroSection />
      <HowItWorksSection />
      <MoodsSection />
      <NotDatingSection />
      <SafetySection />
      <FriendsSection />
      <FaqSection />
      <FinalCtaSection />
      <StickyDownloadBar />
    </>
  );
}
