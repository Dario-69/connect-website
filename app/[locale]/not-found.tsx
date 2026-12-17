import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

/** 404 : un « 4 », une photo ronde à la place du zéro, un « 4 ». Puis deux sorties possibles. */
export default function NotFound() {
  const t = useTranslations("notFound");

  return (
    <section className="bg-yellow py-[var(--section-padding-y)]">
      <div className="container-main flex flex-col items-center text-center">
        <p
          className="display flex items-center gap-[2vw] text-[clamp(7rem,26vw,22rem)] leading-none text-ink"
          aria-label="404"
        >
          <span aria-hidden>4</span>
          <span
            aria-hidden
            className="relative inline-block h-[0.78em] w-[0.62em] overflow-hidden rounded-full"
          >
            <Image
              src="/images/photos/picnic-laugh.jpg"
              alt=""
              fill
              sizes="(min-width: 1024px) 20vw, 30vw"
              className="object-cover"
              priority
            />
          </span>
          <span aria-hidden>4</span>
        </p>
        <h1 className="display mt-10 max-w-3xl text-[clamp(2.5rem,6vw,5rem)] text-ink">
          {t("title")}
        </h1>
        <p className="mt-5 max-w-md text-xl text-ink">{t("text")}</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex h-14 items-center rounded-full bg-ink px-8 font-medium text-white transition-colors hover:bg-ink/85"
          >
            {t("home")}
          </Link>
          <Link
            href="/help"
            className="inline-flex h-14 items-center rounded-full bg-white px-8 font-medium text-ink transition-colors hover:bg-cream"
          >
            {t("help")}
          </Link>
        </div>
      </div>
    </section>
  );
}
