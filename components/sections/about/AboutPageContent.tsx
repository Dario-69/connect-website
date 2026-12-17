import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { SplitWords } from "@/components/motion/SplitWords";

const VALUE_TONES = ["bg-yellow", "bg-blue", "bg-red", "bg-green", "bg-cream"];
const YEAR_TONES = ["text-blue", "text-red"];

/**
 * À propos : un manifeste. Titre géant puis une large bande photo, l'histoire en deux années,
 * la promesse en deux phrases, les valeurs qui s'empilent, et ce qu'on n'est pas, barré.
 */
export async function AboutPageContent({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "pages.about" });
  const tNav = await getTranslations({ locale, namespace: "nav" });
  const values = t.raw("values.items") as [string, string][];
  const story = t.raw("story") as [string, string][];

  return (
    <>
      {/* Manifeste + bande photo */}
      <section className="bg-white pt-[calc(var(--section-padding-y)*0.8)]">
        <div className="container-main max-lg:text-center">
          <h1
            data-anim="words"
            className="display text-[clamp(4rem,12.5vw,13rem)] leading-[0.95] text-ink"
          >
            <SplitWords text={t("hero.title")} />
          </h1>
          <p
            data-anim="up"
            data-delay="0.35"
            className="mx-auto mt-10 max-w-xl text-2xl leading-snug text-ink lg:mx-0"
          >
            {t("hero.text")}
          </p>
        </div>
        <div className="mt-20 px-[clamp(1rem,3vw,2.5rem)]">
          <div
            data-anim="image"
            className="relative aspect-[4/5] overflow-hidden rounded-[2rem] sm:aspect-[21/9]"
          >
            <Image
              src="/images/photos/picnic-laugh.jpg"
              alt=""
              fill
              quality={90}
              sizes="100vw"
              className="object-cover object-[50%_35%]"
            />
          </div>
        </div>
      </section>

      {/* L'histoire en deux années */}
      <section className="bg-white py-[var(--section-padding-y)]">
        <ol className="container-main grid gap-20 lg:grid-cols-2 lg:gap-24">
          {story.map(([year, text], index) => (
            <li key={year} className="max-lg:text-center">
              <span
                data-anim="words"
                className={`display block text-[clamp(6rem,15vw,13rem)] leading-[0.9] ${YEAR_TONES[index % YEAR_TONES.length]}`}
              >
                <SplitWords text={year} />
              </span>
              <p
                data-anim="up"
                className="mx-auto mt-6 max-w-md text-2xl leading-snug text-ink lg:mx-0"
              >
                {text}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* La promesse : ce qu'on enlève, puis ce qu'il reste */}
      <section className="bg-blue py-[var(--section-padding-y)]">
        <div className="container-main text-center">
          <p
            data-anim="up"
            className="mx-auto max-w-4xl text-[clamp(1.5rem,3vw,2.5rem)] leading-snug text-ink/55 line-through decoration-ink decoration-[3px]"
          >
            {t("answer.before")}
          </p>
          <p
            data-anim="words"
            className="display mx-auto mt-10 max-w-5xl text-[clamp(3.25rem,8vw,7.5rem)] text-ink"
          >
            <SplitWords text={t("answer.after")} />
          </p>
        </div>
      </section>

      {/* Mission et vision */}
      <section className="bg-yellow py-[var(--section-padding-y)]">
        <div className="container-main space-y-24 text-center">
          {(["mission", "vision"] as const).map((block) => (
            <div key={block}>
              <p data-anim="up" className="text-base font-medium text-ink/70">
                {t(`${block}.label`)}
              </p>
              <p
                data-anim="words"
                className="display mx-auto mt-6 max-w-5xl text-[clamp(2.5rem,6vw,5.5rem)] text-ink"
              >
                <SplitWords text={t(`${block}.text`)} />
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Valeurs : cartes qui s'empilent au scroll */}
      <section className="bg-white py-[var(--section-padding-y)]">
        <div className="container-main">
          <h2
            data-anim="words"
            className="display text-[clamp(3rem,7vw,6rem)] text-ink max-lg:text-center"
          >
            <SplitWords text={t("values.title")} />
          </h2>
          <ol className="mt-16 space-y-6">
            {values.map(([title, text], index) => (
              <li
                key={title}
                className={`sticky flex min-h-[260px] flex-col justify-center rounded-[2rem] p-10 sm:p-14 max-lg:text-center lg:flex-row lg:items-center lg:justify-between lg:gap-12 ${VALUE_TONES[index % VALUE_TONES.length]}`}
                style={{ top: `calc(96px + ${index * 24}px)` }}
              >
                <h3 className="display text-[clamp(2.5rem,5vw,4.5rem)] text-ink">
                  {title}
                </h3>
                <p className="mx-auto mt-4 max-w-sm text-xl leading-snug text-ink lg:mx-0 lg:mt-0 lg:text-right">
                  {text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Ce qu'on n'est pas : barré */}
      <section className="bg-cream py-[var(--section-padding-y)]">
        <div className="container-main text-center">
          <h2 data-anim="up" className="text-xl font-medium text-ink/60">
            {t("not.title")}
          </h2>
          <ul data-anim="stagger" className="mt-10 space-y-2">
            {(t.raw("not.items") as string[]).map((item) => (
              <li
                key={item}
                className="display text-[clamp(2.75rem,8vw,7rem)] text-ink/30 line-through decoration-red decoration-[0.08em]"
              >
                {item}
              </li>
            ))}
          </ul>
          <p
            data-anim="words"
            className="display mt-10 text-[clamp(3.5rem,10vw,9rem)] text-ink"
          >
            <SplitWords text={t("not.is")} />
          </p>
        </div>
      </section>

      {/* Qui est derrière : une ligne */}
      <section className="bg-white py-[calc(var(--section-padding-y)*0.7)]">
        <div className="container-main flex flex-col items-center gap-8 text-center lg:flex-row lg:justify-between lg:text-left">
          <p data-anim="up" className="text-xl text-ink">
            {t("company.text")}
          </p>
          <div data-anim="up" className="flex flex-wrap justify-center gap-3">
            <Link
              href="/press"
              className="inline-flex h-14 items-center rounded-full bg-ink px-8 font-medium text-white transition-colors hover:bg-yellow hover:text-ink"
            >
              {tNav("press")}
            </Link>
            <Link
              href="/cities"
              className="inline-flex h-14 items-center rounded-full bg-cream px-8 font-medium text-ink transition-colors hover:bg-yellow"
            >
              {tNav("cities")}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
