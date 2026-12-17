import Image from "next/image";
import { useTranslations } from "next-intl";
import { CheckIcon, LinkIcon } from "@/components/icons/LineIcons";
import { SplitWords } from "@/components/motion/SplitWords";

/** Les trois personnes qui rejoignent la sortie par le lien. */
const FACES = [
  { src: "/images/photos/friends-hug.jpg", position: "object-[30%_30%]" },
  { src: "/images/photos/picnic-laugh.jpg", position: "object-[50%_30%]" },
  { src: "/images/moods/coffee.jpg", position: "object-center" },
];

/**
 * Lance ta propre sortie : tout est centré sur le lien à partager. En dessous, trois visages
 * qui arrivent un par un, et la sortie se lance à 3.
 */
export function FriendsSection() {
  const t = useTranslations("home.friends");

  return (
    <section className="overflow-hidden bg-green py-[var(--section-padding-y)]">
      <div className="container-main text-center">
        <h2
          data-anim="words"
          className="display mx-auto max-w-4xl text-[clamp(3.25rem,8vw,7.5rem)] text-ink"
        >
          <SplitWords text={t("title")} />
        </h2>
        <p
          data-anim="up"
          className="mx-auto mt-8 max-w-lg text-xl leading-snug text-ink"
        >
          {t("text")}
        </p>

        {/* Le lien */}
        <div
          data-anim="up"
          className="mx-auto mt-16 inline-flex max-w-full items-center gap-4 rounded-full bg-white py-3 pl-3 pr-8 shadow-[0_30px_60px_-25px_rgba(17,17,19,0.4)]"
        >
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-yellow">
            <LinkIcon className="h-6 w-6" />
          </span>
          <span className="display truncate text-[clamp(1.5rem,4vw,3rem)] normal-case text-ink">
            connectnow.fr/s/K7P2Q
          </span>
        </div>

        {/* Les visages qui rejoignent */}
        <div className="mt-14 flex flex-col items-center gap-5">
          <ul data-anim="stagger" className="flex -space-x-5">
            {FACES.map((face) => (
              <li
                key={face.src}
                className="relative h-24 w-24 overflow-hidden rounded-full border-[5px] border-green sm:h-28 sm:w-28"
              >
                <Image
                  src={face.src}
                  alt=""
                  fill
                  quality={90}
                  sizes="112px"
                  className={`object-cover ${face.position}`}
                />
              </li>
            ))}
          </ul>
          <p
            data-anim="up"
            className="inline-flex items-center gap-3 rounded-full bg-ink px-6 py-3 font-medium text-white"
          >
            <CheckIcon className="h-4 w-4" />
            {t("joined")}
          </p>
        </div>

        <ul
          data-anim="stagger"
          className="mt-14 flex flex-wrap justify-center gap-3"
        >
          {(["link", "three", "anywhere"] as const).map((key) => (
            <li
              key={key}
              className="rounded-full bg-white/60 px-5 py-2.5 text-base font-medium text-ink"
            >
              {t(`points.${key}`)}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
