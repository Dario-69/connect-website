import Image from "next/image";
import { useTranslations } from "next-intl";
import { GroupIcon, PinIcon } from "@/components/icons/LineIcons";
import { SplitWords } from "@/components/motion/SplitWords";
import { StoreButtons } from "@/components/ui/StoreButtons";

function InvitationCard() {
  const t = useTranslations("home.hero.mockup");

  return (
    <div className="w-[270px] rounded-3xl bg-white p-6 text-left shadow-[0_40px_80px_-30px_rgba(0,0,0,0.45)] sm:w-[290px]">
      <p className="inline-flex rounded-full bg-yellow px-3 py-1 text-xs font-medium text-ink">
        {t("label")}
      </p>
      <p className="display mt-4 text-5xl text-ink">{t("activity")}</p>
      <p className="mt-1 text-lg font-medium text-ink">{t("when")}</p>
      <div className="mt-3 space-y-1 text-sm text-ink/70">
        <p className="flex items-center gap-2">
          <PinIcon className="h-4 w-4" /> {t("place")}
        </p>
        <p className="flex items-center gap-2">
          <GroupIcon className="h-4 w-4" /> {t("group")}
        </p>
      </div>
      <div className="mt-5 grid grid-cols-2 gap-2">
        <span className="flex h-11 items-center justify-center rounded-full bg-yellow text-sm font-medium text-ink">
          {t("accept")}
        </span>
        <span className="flex h-11 items-center justify-center rounded-full bg-cream text-sm font-medium text-ink">
          {t("decline")}
        </span>
      </div>
    </div>
  );
}

/**
 * Accueil : un seul grand aplat jaune. Le titre à gauche ; à droite, la photo dans une arche,
 * l'invitation posée dessus et deux bulles de l'app qui flottent autour.
 */
export function HeroSection() {
  const t = useTranslations("home.hero");

  return (
    <section className="overflow-hidden bg-yellow">
      <div className="container-main grid items-center gap-16 py-20 lg:min-h-[calc(100svh-72px)] lg:grid-cols-[1.1fr_1fr] lg:gap-10 lg:py-16">
        <div className="max-lg:text-center">
          <h1
            data-anim="words"
            className="display text-[clamp(3.5rem,7.6vw,8rem)] text-ink"
          >
            <SplitWords
              text={[
                t("titleLine1"),
                `${t("titleLine2")} ${t("titleHighlight")}`,
              ]}
            />
          </h1>
          <p
            data-anim="up"
            data-delay="0.4"
            className="mx-auto mt-8 max-w-md text-lg leading-relaxed text-ink sm:text-xl lg:mx-0"
          >
            {t("subtitle")}
          </p>
          <div data-anim="up" data-delay="0.55" className="mt-10">
            <StoreButtons tone="onYellow" />
          </div>
        </div>

        {/* Photo en arche + invitation + bulles */}
        <div className="relative mx-auto w-full max-w-[520px]">
          <div
            data-anim="image"
            className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[2rem]"
          >
            <Image
              quality={90}
              src="/images/photos/hero-toast.jpg"
              alt=""
              fill
              priority
              sizes="(min-width: 1024px) 60vw, (min-width: 640px) 100vw, 200vw"
              className="object-cover"
            />
          </div>
          <p
            data-anim="up"
            data-delay="0.8"
            className="absolute -left-2 top-[18%] rounded-full bg-green px-5 py-3 text-sm font-medium text-ink shadow-lg sm:-left-10"
          >
            {t("mockup.chipFound")}
          </p>
          <p
            data-anim="up"
            data-delay="1"
            className="absolute right-3 top-[3%] max-w-[180px] sm:top-[38%] sm:max-w-[200px] rounded-3xl bg-white px-5 py-3 text-sm font-medium text-ink shadow-lg sm:-right-8"
          >
            {t("mockup.chipKey")}
          </p>
          {/* Centrage sur le parent, animation sur l'enfant : GSAP réécrit `translate`. */}
          <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 lg:-left-16 lg:translate-x-0">
            <div data-anim="up" data-delay="0.9">
              <InvitationCard />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
