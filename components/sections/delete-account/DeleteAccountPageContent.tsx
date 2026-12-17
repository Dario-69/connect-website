import { getTranslations } from "next-intl/server";
import { SplitWords } from "@/components/motion/SplitWords";
import { HELP_EMAIL } from "@/lib/constants";

const STEP_TONES = ["bg-white", "bg-white", "bg-red", "bg-ink text-white"];

/**
 * Supprimer mon compte : une page pratique. Le chemin dans l'app en pastilles reliées,
 * puis ce qui disparaît (barré) face à ce qui reste, et le recours par email.
 */
export async function DeleteAccountPageContent({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "pages.deleteAccount" });
  const steps = t.raw("steps") as string[];
  const mailto = `mailto:${HELP_EMAIL}?subject=${encodeURIComponent(t("mailSubject"))}`;

  return (
    <>
      {/* Titre + chemin dans l'app */}
      <section className="bg-cream py-[var(--section-padding-y)]">
        <div className="container-main text-center">
          <h1
            data-anim="words"
            className="display mx-auto max-w-4xl text-[clamp(3.5rem,9vw,8rem)] text-ink"
          >
            <SplitWords text={t("hero.title")} />
          </h1>
          <p data-anim="up" data-delay="0.3" className="mt-8 text-xl text-ink">
            {t("hero.text")}
          </p>

          <p data-anim="up" className="mt-20 text-base font-medium text-ink/60">
            {t("stepsTitle")}
          </p>
          <ol
            data-anim="stagger"
            className="mt-6 flex flex-col items-center justify-center gap-3 lg:flex-row lg:gap-0"
          >
            {steps.map((step, index) => (
              <li
                key={step}
                className="flex items-center max-lg:flex-col max-lg:gap-3"
              >
                <span
                  className={`display rounded-full px-7 py-4 text-[clamp(1.75rem,3vw,2.5rem)] shadow-[0_10px_30px_rgba(17,17,19,0.06)] ${STEP_TONES[index] ?? "bg-white"} ${index < 3 ? "text-ink" : ""}`}
                >
                  {step}
                </span>
                {index < steps.length - 1 ? (
                  <span
                    className="display px-4 text-4xl text-ink/30 max-lg:rotate-90"
                    aria-hidden
                  >
                    →
                  </span>
                ) : null}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Effacé / gardé */}
      <section className="bg-white py-[var(--section-padding-y)]">
        <div className="container-main grid gap-4 lg:grid-cols-[1.4fr_1fr]">
          <div
            data-anim="up"
            className="rounded-[2rem] bg-cream p-10 sm:p-14 max-lg:text-center"
          >
            <h2 className="display text-[clamp(3rem,6vw,5rem)] text-ink">
              {t("erased.title")}
            </h2>
            <ul className="mt-8 space-y-2">
              {(t.raw("erased.items") as string[]).map((item) => (
                <li
                  key={item}
                  className="display text-[clamp(1.6rem,2.6vw,2.25rem)] text-ink/55 line-through decoration-red decoration-[0.1em]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div
            data-anim="up"
            className="rounded-[2rem] bg-green p-10 sm:p-14 max-lg:text-center"
          >
            <h2 className="display text-[clamp(3rem,6vw,5rem)] text-ink">
              {t("kept.title")}
            </h2>
            <ul className="mt-8 space-y-6">
              {(t.raw("kept.items") as string[]).map((item) => (
                <li key={item} className="text-lg leading-relaxed text-ink">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Sans l'app */}
      <section className="bg-white pb-[var(--section-padding-y)]">
        <div
          data-anim="up"
          className="mx-[clamp(1rem,4vw,2rem)] flex flex-col items-center gap-8 rounded-[2rem] bg-blue px-8 py-12 text-center lg:mx-auto lg:max-w-5xl lg:flex-row lg:justify-between lg:px-14 lg:text-left"
        >
          <div>
            <h2 className="display text-[clamp(2.5rem,4.5vw,3.75rem)] text-ink">
              {t("noApp.title")}
            </h2>
            <p className="mt-3 max-w-md text-lg text-ink">{t("noApp.text")}</p>
          </div>
          <a
            href={mailto}
            className="inline-flex h-14 shrink-0 items-center rounded-full bg-ink px-8 font-medium text-white transition-colors hover:bg-white hover:text-ink"
          >
            {t("noApp.button")}
          </a>
        </div>
      </section>
    </>
  );
}
