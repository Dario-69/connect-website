import Image from "next/image";
import { useTranslations } from "next-intl";
import { SplitWords } from "@/components/motion/SplitWords";
import { StoreButtons } from "@/components/ui/StoreButtons";

/**
 * Dernier appel : la photo en plein écran (avec une marge), le titre dans un aplat jaune
 * et la chute « Il ne le sait pas encore. » en autocollant.
 */
export function FinalCtaSection() {
  const t = useTranslations("home.cta");

  return (
    <section className="bg-white p-[clamp(1rem,3vw,2.5rem)]">
      <div className="relative flex min-h-[calc(100svh-72px-5rem)] items-center justify-center overflow-hidden rounded-[2rem] px-4 py-20">
        <div data-anim="parallax" className="absolute inset-0">
          <Image
            quality={90}
            src="/images/photos/picnic-laugh.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div className="relative w-full max-w-3xl">
          <div className="rounded-[2rem] bg-yellow px-8 py-14 text-center sm:px-14">
            <h2
              data-anim="words"
              className="display text-[clamp(3rem,7vw,6rem)] text-ink"
            >
              <SplitWords text={t("title")} />
            </h2>
            <p data-anim="up" className="mt-6 text-xl text-ink">
              {t("text")}
            </p>
            <div data-anim="up" data-delay="0.15" className="mt-10">
              <StoreButtons
                tone="onYellow"
                className="justify-center lg:justify-center"
              />
            </div>
          </div>
          {/* La chute, en autocollant : inclinaison sur l'enfant, GSAP anime le parent */}
          <div className="absolute -top-6 right-4 sm:-right-6">
            <div data-anim="up" data-delay="0.5">
              <p className="display rotate-6 rounded-2xl bg-white px-5 py-3 text-2xl text-ink shadow-lg sm:text-3xl">
                {t("subtitle")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
