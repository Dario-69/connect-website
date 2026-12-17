import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { SplitWords } from "@/components/motion/SplitWords";
import { CheckIcon } from "@/components/icons/LineIcons";
import { HELP_EMAIL } from "@/lib/constants";

const PHASES = [
  { key: "before", tone: "bg-blue" },
  { key: "during", tone: "bg-yellow" },
  { key: "after", tone: "bg-green" },
] as const;

/** Les règles en autocollants : couleur et inclinaison propres à chacun. */
const STICKERS = [
  "bg-yellow -rotate-3",
  "bg-blue rotate-2",
  "bg-red -rotate-1",
  "bg-green rotate-3",
  "bg-white -rotate-2",
  "bg-blue rotate-1",
];

/**
 * Sécurité : grande photo avec le titre posé dessus, trois temps en aplats pleine hauteur,
 * données « caviardées », règles en autocollants, numéros d'urgence géants.
 */
export async function SafetyPageContent({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "pages.safety" });
  const numbers = t.raw("problem.numbers") as [string, string][];

  return (
    <>
      {/* Photo plein écran, titre dans un aplat posé dessus */}
      <section className="relative flex min-h-[calc(100svh-72px)] items-end overflow-hidden p-[clamp(1rem,3vw,2.5rem)]">
        <div data-anim="parallax" className="absolute inset-0">
          <Image
            src="/images/photos/terrace.jpg"
            alt=""
            fill
            priority
            quality={90}
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div className="relative w-full max-w-3xl rounded-[2rem] bg-blue p-[clamp(2rem,5vw,4rem)] max-lg:text-center">
          <h1
            data-anim="words"
            className="display text-[clamp(3.25rem,7.5vw,7rem)] text-ink"
          >
            <SplitWords text={t("hero.title")} />
          </h1>
          <p className="mt-6 text-xl text-ink">{t("hero.text")}</p>
        </div>
      </section>

      {/* Avant, pendant, après : un aplat par temps, un mot géant, des pastilles */}
      {PHASES.map(({ key, tone }) => (
        <section
          key={key}
          className={`flex min-h-[80svh] flex-col justify-center overflow-hidden py-[var(--section-padding-y)] ${tone}`}
        >
          <div className="container-main max-lg:text-center">
            <h2
              data-anim="words"
              className="display text-[clamp(5rem,19vw,17rem)] leading-[0.95] text-ink"
            >
              <SplitWords text={t(`phases.${key}.title`)} />
            </h2>
            <ul
              data-anim="stagger"
              className="mt-12 flex flex-wrap gap-3 max-lg:justify-center"
            >
              {(t.raw(`phases.${key}.items`) as string[]).map((item) => (
                <li
                  key={item}
                  className="rounded-full bg-white px-6 py-3 text-lg font-medium text-ink sm:text-xl"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}

      {/* Ce qui reste privé : les données apparaissent caviardées */}
      <section className="bg-white py-[var(--section-padding-y)]">
        <div className="container-main max-lg:text-center">
          <h2
            data-anim="words"
            className="display max-w-4xl text-[clamp(3rem,7vw,6rem)] text-ink"
          >
            <SplitWords text={t("hidden.title")} />
          </h2>
          <ul data-anim="stagger" className="mt-16 space-y-4">
            {(t.raw("hidden.items") as string[]).map((item) => (
              <li
                key={item}
                className="flex items-center gap-5 max-lg:flex-col max-lg:gap-2"
              >
                <span className="display w-[min(100%,22rem)] text-4xl text-ink sm:text-5xl lg:shrink-0">
                  {item}
                </span>
                <span
                  className="h-10 w-full max-w-xl rounded-full bg-ink sm:h-12"
                  aria-hidden
                />
              </li>
            ))}
          </ul>
          <p
            data-anim="up"
            className="mt-16 inline-block rounded-full bg-green px-6 py-3 text-lg font-medium text-ink"
          >
            {t("hidden.visible")}
          </p>
        </div>
      </section>

      {/* Règles : des autocollants */}
      <section className="overflow-hidden bg-cream py-[var(--section-padding-y)]">
        <div className="container-main text-center">
          <h2
            data-anim="words"
            className="display mx-auto max-w-4xl text-[clamp(3rem,7vw,6rem)] text-ink"
          >
            <SplitWords text={t("rules.title")} />
          </h2>
          <ul
            data-anim="stagger"
            className="mx-auto mt-16 flex max-w-5xl flex-wrap justify-center gap-5"
          >
            {(t.raw("rules.items") as string[]).map((rule, index) => (
              <li key={rule}>
                {/* L'inclinaison est sur l'enfant : GSAP anime le <li>. */}
                <span
                  className={`display block rounded-3xl px-8 py-6 text-[clamp(2rem,4vw,3.25rem)] text-ink shadow-[0_10px_30px_rgba(17,17,19,0.08)] transition-[rotate] duration-500 hover:rotate-0 ${STICKERS[index % STICKERS.length]}`}
                >
                  {rule}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Conseils : une carte posée sur une photo */}
      <section className="bg-white p-[clamp(1rem,3vw,2.5rem)]">
        <div className="relative flex min-h-[720px] items-center overflow-hidden rounded-[2rem] px-[clamp(1rem,5vw,4rem)] py-16 max-lg:justify-center">
          <div data-anim="parallax" className="absolute inset-0">
            <Image
              src="/images/moods/games.jpg"
              alt=""
              fill
              quality={90}
              sizes="100vw"
              className="object-cover"
            />
          </div>
          <div
            data-anim="up"
            className="relative w-full max-w-lg rounded-[2rem] bg-white p-[clamp(2rem,4vw,3.5rem)] max-lg:text-center"
          >
            <h2 className="display text-[clamp(2.75rem,5vw,4rem)] text-ink">
              {t("tips.title")}
            </h2>
            <ul className="mt-8 space-y-4">
              {(t.raw("tips.items") as string[]).map((tip) => (
                <li
                  key={tip}
                  className="flex items-center gap-4 text-lg text-ink max-lg:flex-col max-lg:gap-2"
                >
                  <span
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-yellow"
                    aria-hidden
                  >
                    <CheckIcon className="h-4 w-4" />
                  </span>
                  {tip}
                </li>
              ))}
            </ul>
            <p className="mt-8 text-base leading-relaxed text-ink/60">
              {t("tips.honest")}
            </p>
          </div>
        </div>
      </section>

      {/* Urgence : trois numéros géants */}
      <section className="bg-red py-[var(--section-padding-y)]">
        <div className="container-main text-center">
          <h2
            data-anim="words"
            className="display text-[clamp(3.5rem,9vw,8rem)] text-ink"
          >
            <SplitWords text={t("problem.title")} />
          </h2>
          <ul
            data-anim="stagger"
            className="mt-16 flex flex-wrap justify-center gap-4"
          >
            {numbers.map(([number, label]) => (
              <li key={number}>
                <a
                  href={number === "114" ? `sms:${number}` : `tel:${number}`}
                  className="flex w-[min(80vw,15rem)] flex-col items-center rounded-[2rem] bg-white px-6 py-8 transition-transform duration-500 hover:-translate-y-1"
                >
                  <span className="display text-[clamp(4.5rem,9vw,7rem)] leading-none text-ink">
                    {number}
                  </span>
                  <span className="mt-3 text-lg font-medium text-ink">
                    {label}
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <p data-anim="up" className="mt-16 text-xl text-ink">
            {t("problem.later")}{" "}
            <a
              href={`mailto:${HELP_EMAIL}`}
              className="font-medium underline decoration-2 underline-offset-4"
            >
              {HELP_EMAIL}
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
