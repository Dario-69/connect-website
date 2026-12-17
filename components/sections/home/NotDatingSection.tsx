import { useTranslations } from "next-intl";
import { CrossIcon } from "@/components/icons/LineIcons";
import { SplitWords } from "@/components/motion/SplitWords";

/** Trois cartes en éventail, clin d'œil aux cartes de profil des apps de rencontre. */
const CARDS = [
  { key: "swipe", tilt: "lg:-rotate-6 lg:translate-y-6" },
  { key: "profile", tilt: "lg:z-10" },
  { key: "dm", tilt: "lg:rotate-6 lg:translate-y-6" },
] as const;

export function NotDatingSection() {
  const t = useTranslations("home.notDating");

  return (
    <section className="overflow-hidden bg-red py-[var(--section-padding-y)]">
      <div className="container-main text-center">
        <h2
          data-anim="words"
          className="display mx-auto max-w-5xl text-[clamp(3.5rem,10vw,9rem)] text-ink"
        >
          <SplitWords text={t("title")} />
        </h2>

        <ul
          data-anim="stagger"
          className="mx-auto mt-20 flex max-w-5xl flex-col items-center gap-5 lg:flex-row lg:justify-center lg:gap-0"
        >
          {CARDS.map(({ key, tilt }) => (
            <li
              key={key}
              className={`group relative lg:-mx-4 lg:hover:z-20 ${tilt.includes("z-10") ? "z-10" : ""}`}
            >
              {/* L'inclinaison est sur l'enfant : GSAP anime le <li>. Au survol, la carte se redresse. */}
              <div
                className={`relative flex aspect-[3/4] w-[min(80vw,320px)] flex-col justify-between overflow-hidden rounded-[2rem] bg-white p-8 text-left shadow-[0_30px_60px_-20px_rgba(17,17,19,0.35)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:group-hover:-translate-y-4 lg:group-hover:rotate-0 ${tilt}`}
              >
                <span
                  className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full bg-red transition-transform duration-500 group-hover:rotate-90"
                  aria-hidden
                >
                  <CrossIcon className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="display text-[2.75rem] text-ink">
                    {t(`items.${key}.title`)}
                  </h3>
                  {/* Écrans tactiles : le texte reste visible. Souris : il arrive au survol. */}
                  <p className="mt-3 text-base leading-relaxed text-ink/70 [@media(hover:hover)]:sr-only">
                    {t(`items.${key}.text`)}
                  </p>
                </div>

                {/* Le reveal : un aplat jaune qui s'ouvre en cercle depuis la croix. */}
                <div
                  aria-hidden
                  className="absolute inset-0 hidden flex-col justify-end bg-yellow p-8 transition-[clip-path] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] [clip-path:circle(0%_at_3.75rem_3.75rem)] group-hover:[clip-path:circle(150%_at_3.75rem_3.75rem)] [@media(hover:hover)]:flex"
                >
                  <p className="display text-xl text-ink/60">
                    {t(`items.${key}.title`)}
                  </p>
                  <p className="mt-3 text-2xl font-medium leading-snug text-ink">
                    {t(`items.${key}.text`)}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
