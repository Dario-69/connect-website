import { useTranslations } from "next-intl";
import { SplitWords } from "@/components/motion/SplitWords";
import { FaqList } from "@/components/sections/shared/FaqList";
import { HELP_EMAIL } from "@/lib/constants";

const ITEMS = ["free", "where", "who", "noGroup", "cancel", "dating"] as const;

/** Questions fréquentes : titre centré, questions repliées sur deux colonnes, contact en pied. */
export function FaqSection() {
  const t = useTranslations("home.faq");
  const items = ITEMS.map(
    (key) => [t(`items.${key}.q`), t(`items.${key}.a`)] as [string, string],
  );

  return (
    <section id="faq" className="bg-white py-[var(--section-padding-y)]">
      <div className="container-main">
        <h2
          data-anim="words"
          className="display text-center text-[clamp(3rem,7vw,6.5rem)] text-ink"
        >
          <SplitWords text={t("title")} />
        </h2>
        <div className="mt-16 grid gap-3 lg:grid-cols-2 lg:items-start">
          <FaqList items={items.slice(0, 3)} />
          <FaqList items={items.slice(3)} />
        </div>
        <p data-anim="up" className="mt-12 text-center text-lg text-ink/75">
          {t("more")}{" "}
          <a
            href={`mailto:${HELP_EMAIL}`}
            className="font-medium text-ink underline decoration-yellow decoration-[3px] underline-offset-4 hover:decoration-ink"
          >
            {HELP_EMAIL}
          </a>
        </p>
      </div>
    </section>
  );
}
