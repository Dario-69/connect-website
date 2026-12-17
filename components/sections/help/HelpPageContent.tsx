import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { SplitWords } from "@/components/motion/SplitWords";
import { FaqList } from "@/components/sections/shared/FaqList";
import { HELP_EMAIL } from "@/lib/constants";

export const HELP_GROUPS = ["start", "outings", "group", "account"] as const;

const GROUP_TONES: Record<(typeof HELP_GROUPS)[number], string> = {
  start: "bg-yellow",
  outings: "bg-blue",
  group: "bg-red",
  account: "bg-green",
};

const linkClass =
  "font-medium text-ink underline decoration-ink decoration-2 underline-offset-4 hover:decoration-[3px]";

/**
 * Aide : un centre d'aide, pas une page vitrine. Titre centré, raccourcis vers les thèmes,
 * une seule colonne de questions repliées (on ne lit que ce qu'on ouvre).
 */
export async function HelpPageContent({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "pages.help" });

  return (
    <>
      <section className="bg-yellow pb-[calc(var(--section-padding-y)*0.7)] pt-[var(--section-padding-y)]">
        <div className="container-main text-center">
          <h1
            data-anim="words"
            className="display text-[clamp(4rem,13vw,12rem)] leading-[0.95] text-ink"
          >
            <SplitWords text={t("hero.title")} />
          </h1>
          <p data-anim="up" data-delay="0.3" className="mt-8 text-xl text-ink">
            {t("hero.text")}{" "}
            <a href={`mailto:${HELP_EMAIL}`} className={linkClass}>
              {HELP_EMAIL}
            </a>
          </p>
          <nav
            data-anim="stagger"
            aria-label={t("hero.title")}
            className="mt-12 flex flex-wrap justify-center gap-3"
          >
            {HELP_GROUPS.map((group) => (
              <a
                key={group}
                href={`#${group}`}
                className="rounded-full bg-white px-6 py-3 text-lg font-medium text-ink transition-colors hover:bg-ink hover:text-white"
              >
                {t(`groups.${group}.title`)}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <section className="bg-white py-[calc(var(--section-padding-y)*0.7)]">
        <div className="mx-auto max-w-3xl space-y-24 px-[clamp(1.5rem,6vw,5.5rem)] lg:px-0">
          {HELP_GROUPS.map((group) => (
            <div key={group} id={group} className="scroll-mt-28">
              <div className="max-lg:text-center">
                <h2
                  data-anim="up"
                  className={`display inline-block rounded-full px-6 py-2 text-3xl text-ink sm:text-4xl ${GROUP_TONES[group]}`}
                >
                  {t(`groups.${group}.title`)}
                </h2>
              </div>
              <div className="mt-8">
                <FaqList
                  items={t.raw(`groups.${group}.items`) as [string, string][]}
                />
              </div>
              {group === "account" ? (
                <p className="mt-6 max-lg:text-center">
                  <Link
                    href="/delete-account"
                    className={`text-lg ${linkClass}`}
                  >
                    {t("deleteLink")}
                  </Link>
                </p>
              ) : null}
            </div>
          ))}
        </div>
      </section>

      {/* Contact : une carte, pas un aplat pleine largeur */}
      <section className="bg-white pb-[var(--section-padding-y)]">
        <div
          data-anim="up"
          className="mx-auto max-w-3xl rounded-[2rem] bg-blue px-8 py-14 text-center max-lg:mx-[clamp(1rem,4vw,2rem)] sm:px-14"
        >
          <h2 className="display text-[clamp(2.75rem,6vw,4.5rem)] text-ink">
            {t("contact.title")}
          </h2>
          <p className="mt-4 text-lg text-ink">{t("contact.text")}</p>
          <a
            href={`mailto:${HELP_EMAIL}`}
            className="mt-8 inline-flex h-14 items-center rounded-full bg-ink px-8 font-medium text-white transition-colors hover:bg-yellow hover:text-ink"
          >
            {HELP_EMAIL}
          </a>
          <p className="mt-8 text-base font-medium text-ink/80">
            {t("contact.emergency")}
          </p>
        </div>
      </section>
    </>
  );
}
