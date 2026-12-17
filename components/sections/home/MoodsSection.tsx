import Image from "next/image";
import { useTranslations } from "next-intl";
import { SplitWords } from "@/components/motion/SplitWords";

/**
 * Les 12 envies de l'app. Une vraie photo quand on en a une,
 * sinon un aplat de couleur franc.
 */
// `wide` : photo paysage, recadrée par la hauteur dans une carte en portrait.
const MOODS: { key: string; photo?: string; tone?: string; wide?: boolean }[] =
  [
    { key: "coffee", photo: "/images/moods/coffee.jpg" },
    { key: "meal", photo: "/images/moods/meal.jpg" },
    { key: "brunch", photo: "/images/moods/brunch.jpg" },
    { key: "drinks", photo: "/images/photos/drinks.jpg", wide: true },
    { key: "walk", photo: "/images/photos/walk.jpg", wide: true },
    { key: "picnic", photo: "/images/photos/picnic-park.jpg" },
    { key: "games", photo: "/images/moods/games.jpg" },
    { key: "bowling", photo: "/images/moods/bowling.jpg" },
    { key: "billiards", photo: "/images/moods/billiards.jpg" },
    { key: "karaoke", photo: "/images/moods/karaoke.jpg" },
    { key: "cinema", photo: "/images/moods/cinema.jpg" },
    { key: "museum", photo: "/images/moods/museum.jpg" },
  ];

/** Une couleur de la charte par carte, en rotation. */
const TONES = ["bg-yellow", "bg-blue", "bg-red", "bg-green"];

export function MoodsSection() {
  const t = useTranslations("home.moods");

  return (
    // L'épingle GSAP enveloppe l'élément épinglé : on épingle un div intérieur pour que React
    // retrouve toujours la <section> à sa place quand on change de page.
    <section className="bg-white">
      <div
        data-anim="hscroll"
        className="overflow-hidden py-[var(--section-padding-y)] lg:h-[calc(100svh-72px)] lg:py-0"
      >
        <div
          data-hscroll-track
          className="flex flex-col lg:h-full lg:w-max lg:flex-row lg:items-center"
        >
          {/* Titre : au-dessus sur mobile, premier panneau sur ordinateur */}
          <div className="shrink-0 px-[clamp(1.5rem,6vw,5.5rem)] max-lg:text-center lg:w-[44vw]">
            <h2
              data-anim="words"
              className="display text-[clamp(3.25rem,7vw,6.5rem)] text-ink"
            >
              <SplitWords text={t("title")} />
            </h2>
            <p
              data-anim="up"
              className="mx-auto mt-8 max-w-sm text-xl leading-snug text-ink/75 lg:mx-0"
            >
              {t("description")}
            </p>
          </div>

          {/* Cartes : glissées au doigt sur mobile, défilement épinglé sur ordinateur */}
          <ul className="mt-16 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[clamp(1.5rem,6vw,5.5rem)] pb-4 [scrollbar-width:none] lg:mt-0 lg:gap-6 lg:overflow-visible lg:pl-0 lg:pb-0">
            {MOODS.map((mood, index) => (
              <li
                key={mood.key}
                className="w-[72vw] max-w-[320px] shrink-0 snap-center lg:w-[clamp(260px,22vw,360px)] lg:max-w-none"
              >
                <div
                  className={`group relative aspect-[4/5] overflow-hidden rounded-3xl ${mood.tone ?? "bg-cream"}`}
                >
                  {mood.photo ? (
                    <Image
                      src={mood.photo}
                      alt=""
                      fill
                      // Chargées d'avance : le défilement horizontal déplace les cartes par
                      // transformation, le chargement différé du navigateur ne les voit pas arriver.
                      loading="eager"
                      quality={90}
                      sizes={
                        mood.wide
                          ? "(min-width: 1024px) 50vw, 140vw"
                          : "(min-width: 1024px) 22vw, 72vw"
                      }
                      className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                    />
                  ) : (
                    <span className="display absolute inset-x-6 bottom-6 text-[clamp(3rem,5vw,4.5rem)] text-ink">
                      {t(`items.${mood.key}`)}
                    </span>
                  )}
                </div>
                <p className="mt-5 max-lg:text-center">
                  <span
                    className={`display inline-block rounded-full px-5 py-2 text-2xl text-ink ${TONES[index % TONES.length]}`}
                  >
                    {t(`items.${mood.key}`)}
                  </span>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
