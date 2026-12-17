import { getTranslations } from "next-intl/server";
import { SplitWords } from "@/components/motion/SplitWords";
import { CopyButton } from "@/components/sections/press/CopyButton";
import { HELP_EMAIL } from "@/lib/constants";

const ANGLE_TONES = ["bg-red", "bg-blue", "bg-green"];

/**
 * Presse : un dossier de presse. La fiche est dans l'en-tête, la phrase en grand,
 * les textes à copier, les angles comme des titres de une, puis logos et contact côte à côte.
 */
export async function PressPageContent({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "pages.press" });
  const facts = t.raw("facts") as [string, string][];
  const texts = t.raw("texts") as [string, string][];
  const kit = t.raw("kit") as [string, string, string][];
  const mailto = `mailto:${HELP_EMAIL}?subject=${encodeURIComponent(t("mailSubject"))}`;

  return (
    <>
      {/* Titre + fiche d'identité */}
      <section className="bg-cream py-[var(--section-padding-y)]">
        <div className="container-main grid gap-16 lg:grid-cols-[1.3fr_1fr] lg:items-center lg:gap-20">
          <div className="max-lg:text-center">
            <h1
              data-anim="words"
              className="display text-[clamp(3.75rem,9vw,8.5rem)] text-ink"
            >
              <SplitWords text={t("hero.title")} />
            </h1>
            <p
              data-anim="up"
              data-delay="0.35"
              className="mt-8 text-xl text-ink"
            >
              {t("hero.text")}
            </p>
          </div>
          <dl
            data-anim="up"
            data-delay="0.5"
            className="rotate-1 rounded-[2rem] bg-white p-8 shadow-[0_20px_50px_rgba(17,17,19,0.08)] sm:p-10"
          >
            <p className="display text-4xl text-ink">Connect Now</p>
            <div className="mt-8 space-y-5">
              {facts.map(([label, value]) => (
                <div key={label}>
                  <dt className="text-sm font-medium text-ink/50">{label}</dt>
                  <dd className="mt-0.5 text-lg font-medium leading-snug text-ink">
                    {value}
                  </dd>
                </div>
              ))}
            </div>
          </dl>
        </div>
      </section>

      {/* La phrase */}
      <section className="bg-yellow py-[var(--section-padding-y)]">
        <div className="container-main text-center">
          <p data-anim="up" className="text-base font-medium text-ink/70">
            {t("pitchTitle")}
          </p>
          <p
            data-anim="words"
            className="display mx-auto mt-8 max-w-5xl text-[clamp(2.5rem,5.5vw,5rem)] text-ink"
          >
            <SplitWords text={t("pitch")} />
          </p>
        </div>
      </section>

      {/* Angles : comme des titres de une */}
      <section className="bg-white py-[var(--section-padding-y)]">
        <div className="container-main">
          <h2
            data-anim="up"
            className="text-xl font-medium text-ink/60 max-lg:text-center"
          >
            {t("angleTitle")}
          </h2>
          <ul data-anim="stagger" className="mt-10 space-y-4">
            {(t.raw("angles") as string[]).map((angle, index) => (
              <li
                key={angle}
                className={`display rounded-[2rem] px-8 py-8 text-[clamp(2.25rem,5.5vw,5rem)] text-ink max-lg:text-center sm:px-12 ${ANGLE_TONES[index % ANGLE_TONES.length]}`}
              >
                {locale === "fr" ? `«\u00a0${angle}\u00a0»` : `“${angle}”`}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Textes à reprendre */}
      <section className="bg-white pb-[var(--section-padding-y)]">
        <div className="container-main">
          <h2
            data-anim="up"
            className="text-xl font-medium text-ink/60 max-lg:text-center"
          >
            {t("textsTitle")}
          </h2>
          <div
            data-anim="stagger"
            className="mt-10 grid gap-4 lg:grid-cols-[2fr_3fr]"
          >
            {texts.map(([label, text]) => (
              <article
                key={label}
                className="flex flex-col rounded-[2rem] bg-cream p-8 sm:p-10"
              >
                <div className="flex items-center justify-between gap-4">
                  <h3 className="display text-3xl text-ink">{label}</h3>
                  <CopyButton
                    text={text}
                    label={t("copy")}
                    done={t("copied")}
                  />
                </div>
                <p className="mt-6 text-base leading-relaxed text-ink/70">
                  {text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Logos + contact, côte à côte */}
      <section className="bg-white pb-[var(--section-padding-y)]">
        <div className="container-main grid gap-4 lg:grid-cols-2">
          <div
            data-anim="up"
            className="rounded-[2rem] bg-cream p-8 sm:p-10 max-lg:text-center"
          >
            <h2 className="display text-4xl text-ink">{t("kitTitle")}</h2>
            <ul className="mt-8 grid grid-cols-2 gap-3">
              {kit.map(([label, format, href]) => (
                <li key={href}>
                  <a
                    href={href}
                    download
                    className="group flex aspect-square flex-col items-center justify-center gap-5 rounded-3xl bg-white p-6 transition-transform duration-500 hover:-translate-y-1"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={href}
                      alt=""
                      className={
                        format === "PNG"
                          ? "h-20 w-20 rounded-[28%]"
                          : "h-10 w-auto"
                      }
                    />
                    <span className="text-sm font-medium text-ink">
                      {label} · {format} ↓
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-ink/60">{t("kitNote")}</p>
          </div>
          <div
            data-anim="up"
            className="flex flex-col justify-between rounded-[2rem] bg-red p-8 sm:p-10 max-lg:items-center max-lg:text-center"
          >
            <div>
              <h2 className="display text-[clamp(3rem,6vw,5rem)] text-ink">
                {t("contactTitle")}
              </h2>
              <p className="mt-4 max-w-sm text-lg text-ink">
                {t("contactText")}
              </p>
            </div>
            <a
              href={mailto}
              className="mt-10 inline-flex h-14 w-fit items-center rounded-full bg-ink px-8 font-medium text-white transition-colors hover:bg-white hover:text-ink"
            >
              {HELP_EMAIL}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
