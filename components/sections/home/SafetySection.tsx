import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { SplitWords } from "@/components/motion/SplitWords";

/** Les mesures posées sur la photo comme des étiquettes (ordinateur), en liste dessous (mobile). */
const ITEMS = [
  { key: "age", spot: "lg:left-[4%] lg:top-[10%]" },
  { key: "group", spot: "lg:right-[5%] lg:top-[16%]" },
  { key: "place", spot: "lg:left-[10%] lg:top-[42%]" },
  { key: "women", spot: "lg:right-[8%] lg:top-[50%]" },
  { key: "report", spot: "lg:left-[5%] lg:bottom-[12%]" },
  { key: "chat", spot: "lg:right-[4%] lg:bottom-[8%]" },
] as const;

/**
 * Sécurité : titre, puis la photo d'une table entre amis avec les six garanties épinglées dessus.
 * Dessous, « Viens ou préviens » défile en bandeau.
 */
export function SafetySection() {
  const t = useTranslations("home.safety");
  const rule = t("rule.title");

  return (
    <section id="securite">
      <div className="bg-blue py-[var(--section-padding-y)]">
        <div className="container-main">
          <div className="text-center">
            <h2
              data-anim="words"
              className="display mx-auto max-w-5xl text-[clamp(3.25rem,8vw,7rem)] text-ink"
            >
              <SplitWords text={t("title")} />
            </h2>
            <p data-anim="up" className="mt-8 text-xl text-ink">
              {t("description")}
            </p>
          </div>

          <div className="relative mt-16">
            <div
              data-anim="image"
              className="relative aspect-[4/5] overflow-hidden rounded-[2rem] sm:aspect-[16/10] lg:aspect-[16/9]"
            >
              <Image
                quality={90}
                src="/images/photos/terrace.jpg"
                alt=""
                fill
                sizes="(min-width: 1024px) 90vw, 100vw"
                className="object-cover"
              />
            </div>
            <ul
              data-anim="stagger"
              className="mt-6 grid gap-3 sm:grid-cols-2 lg:mt-0 lg:block"
            >
              {ITEMS.map(({ key, spot }) => (
                <li
                  key={key}
                  className={`rounded-3xl bg-white px-6 py-4 max-lg:text-center lg:absolute lg:max-w-[290px] lg:shadow-[0_20px_40px_-15px_rgba(17,17,19,0.35)] ${spot}`}
                >
                  <p className="display text-2xl text-ink">
                    {t(`items.${key}.title`)}
                  </p>
                  <p className="mt-1 text-sm leading-snug text-ink/70">
                    {t(`items.${key}.text`)}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div data-anim="up" className="mt-14 flex justify-center">
            <Link
              href="/safety"
              className="inline-flex h-14 items-center rounded-full bg-ink px-8 text-base font-medium text-white transition-colors hover:bg-white hover:text-ink"
            >
              {t("more")} →
            </Link>
          </div>
        </div>
      </div>

      {/* La règle, en bandeau qui défile */}
      <div className="overflow-hidden bg-yellow py-10">
        <div className="marquee flex w-max gap-10" aria-hidden>
          {Array.from({ length: 8 }, (_, index) => (
            <span
              key={index}
              className="display whitespace-nowrap text-[clamp(3rem,7vw,6rem)] text-ink"
            >
              {rule} <span className="text-white">✦</span>
            </span>
          ))}
        </div>
        <p className="sr-only">{rule}</p>
        <p className="container-main mt-6 text-center text-lg font-medium text-ink">
          {t("rule.text")}
        </p>
      </div>
    </section>
  );
}
