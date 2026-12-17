import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { SplitWords } from "@/components/motion/SplitWords";
import { StoreButtons } from "@/components/ui/StoreButtons";

/** Trois photos posées en éventail sous les boutons, comme des tirages sur une table. */
const PRINTS = [
  {
    src: "/images/photos/friends-hug.jpg",
    className: "-rotate-6 translate-y-6",
  },
  { src: "/images/photos/picnic-park.jpg", className: "z-10 rotate-2" },
  { src: "/images/moods/karaoke.jpg", className: "rotate-6 translate-y-8" },
];

const BADGES = ["bg-yellow", "bg-blue", "bg-red", "bg-green"];

/**
 * Télécharger : tout est centré et tourné vers l'action. Titre, boutons, des photos en éventail,
 * puis les 4 étapes en une ligne chacune.
 */
export async function DownloadPageContent({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "pages.download" });
  const steps = t.raw("steps") as string[];

  return (
    <>
      <section className="overflow-hidden bg-yellow pt-[calc(var(--section-padding-y)*0.8)]">
        <div className="container-main text-center">
          <h1
            data-anim="words"
            className="display mx-auto max-w-5xl text-[clamp(3.5rem,9vw,8.5rem)] text-ink"
          >
            <SplitWords text={t("hero.title")} />
          </h1>
          <div data-anim="up" data-delay="0.35" className="mt-12">
            <StoreButtons
              tone="onYellow"
              className="justify-center lg:justify-center"
            />
            <p className="mt-6 text-sm font-medium text-ink/70">
              {t("hero.facts")}
            </p>
          </div>
        </div>
        <div
          data-anim="stagger"
          className="mx-auto mt-20 flex max-w-4xl justify-center px-4"
          aria-hidden
        >
          {PRINTS.map((print) => (
            <div
              key={print.src}
              className={`relative -mx-4 shrink-0 sm:-mx-6 ${print.className.includes("z-10") ? "z-10" : ""}`}
            >
              {/* Inclinaison sur l'enfant : GSAP anime ce bloc. */}
              <div
                className={`relative aspect-[4/5] w-[min(42vw,300px)] overflow-hidden rounded-3xl border-[6px] border-white shadow-[0_20px_50px_rgba(17,17,19,0.15)] ${print.className}`}
              >
                <Image
                  src={print.src}
                  alt=""
                  fill
                  quality={90}
                  sizes="(min-width: 768px) 300px, 42vw"
                  className="object-cover"
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4 étapes : une ligne chacune, en très gros */}
      <section className="bg-white py-[var(--section-padding-y)]">
        <div className="container-main max-lg:text-center">
          <h2 data-anim="up" className="text-xl font-medium text-ink/60">
            {t("stepsTitle")}
          </h2>
          <ol data-anim="stagger" className="mt-10 space-y-6">
            {steps.map((step, index) => (
              <li
                key={step}
                className="flex items-center gap-6 max-sm:flex-col max-sm:gap-3"
              >
                <span
                  className={`display flex h-[clamp(3.5rem,7vw,6rem)] w-[clamp(3.5rem,7vw,6rem)] shrink-0 items-center justify-center rounded-full text-[clamp(2rem,4vw,3.5rem)] text-ink ${BADGES[index % BADGES.length]}`}
                  aria-hidden
                >
                  {index + 1}
                </span>
                <span className="display text-[clamp(2.5rem,7vw,6.5rem)] text-ink">
                  {step}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Sur ordinateur : une simple note */}
      <section className="bg-white pb-[var(--section-padding-y)]">
        <div
          data-anim="up"
          className="mx-[clamp(1rem,4vw,2rem)] flex flex-col items-center gap-3 rounded-[2rem] bg-cream px-8 py-10 text-center lg:mx-auto lg:max-w-3xl lg:flex-row lg:justify-center lg:gap-6"
        >
          <p className="display text-3xl text-ink">{t("desktop.title")}</p>
          <p className="text-lg text-ink/75">{t("desktop.text")}</p>
        </div>
      </section>
    </>
  );
}
