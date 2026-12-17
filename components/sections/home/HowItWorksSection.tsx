import Image from "next/image";
import { useTranslations } from "next-intl";
import { SplitWords } from "@/components/motion/SplitWords";

const STEP_TONES = ["bg-blue", "bg-yellow", "bg-red"];

function StepLabel({
  index,
  title,
  align,
}: {
  index: number;
  title: string;
  align: "left" | "right";
}) {
  return (
    <p
      className={`flex items-center gap-3 text-base font-medium text-ink ${align === "right" ? "justify-end" : ""} max-sm:justify-center`}
    >
      <span
        className={`display flex h-9 w-9 items-center justify-center rounded-full text-xl ${STEP_TONES[index]}`}
        aria-hidden
      >
        {index + 1}
      </span>
      {title}
    </p>
  );
}

/**
 * Comment ça marche : la conversation entre toi et l'app, en trois bulles.
 * Une étape par bulle, et la carte du lieu dans la réponse de l'app.
 */
export function HowItWorksSection() {
  const t = useTranslations("home.how");

  return (
    <section
      id="comment-ca-marche"
      className="bg-cream py-[var(--section-padding-y)]"
    >
      <div className="container-main">
        <h2
          data-anim="words"
          className="display mx-auto max-w-4xl text-center text-[clamp(3rem,7vw,6.5rem)] text-ink"
        >
          <SplitWords text={t("title")} />
        </h2>

        <ol className="mx-auto mt-20 max-w-3xl space-y-14">
          {/* 1. Toi */}
          <li data-anim="up" className="space-y-4">
            <StepLabel index={0} title={t("steps.free.title")} align="right" />
            <div className="flex justify-end max-sm:justify-center">
              <p className="max-w-md rounded-[2rem] rounded-br-lg bg-ink px-7 py-5 text-xl leading-snug text-white sm:text-2xl">
                {t("chat.you")}
              </p>
            </div>
          </li>

          {/* 2. L'app, avec la carte du lieu */}
          <li data-anim="up" className="space-y-4">
            <StepLabel index={1} title={t("steps.group.title")} align="left" />
            <div className="max-w-md overflow-hidden rounded-[2rem] rounded-bl-lg bg-white max-sm:mx-auto">
              <div className="relative aspect-[16/10]">
                <Image
                  quality={90}
                  src="/images/photos/walking-friends.jpg"
                  alt=""
                  fill
                  sizes="(min-width: 640px) 448px, 90vw"
                  className="object-cover"
                />
              </div>
              <p className="px-7 py-5 text-xl leading-snug text-ink sm:text-2xl">
                {t("chat.app")}
              </p>
            </div>
          </li>

          {/* 3. Toi, encore */}
          <li data-anim="up" className="space-y-4">
            <StepLabel index={2} title={t("steps.go.title")} align="right" />
            <div className="flex justify-end max-sm:justify-center">
              <p className="display rounded-[2rem] rounded-br-lg bg-yellow px-8 py-5 text-4xl text-ink sm:text-5xl">
                {t("chat.reply")}
              </p>
            </div>
          </li>
        </ol>

        <p
          data-anim="up"
          className="mx-auto mt-20 max-w-lg text-center text-xl font-medium leading-snug text-ink"
        >
          {t("note")}
        </p>
      </div>
    </section>
  );
}
