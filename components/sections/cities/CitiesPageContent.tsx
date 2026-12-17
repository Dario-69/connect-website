import { getTranslations } from "next-intl/server";
import { SplitWords } from "@/components/motion/SplitWords";
import { CityForm } from "@/components/sections/cities/CityForm";

const CITY_TONES = ["text-ink", "text-white"];

/** La photo de Paris, optimisée par Next, sert de matière aux lettres du mot « Paris ». */
const PARIS_TEXTURE =
  "/_next/image?url=%2Fimages%2Fphotos%2Fparis-street.jpg&w=1920&q=75";

/**
 * Bientôt dans ta ville : l'action d'abord. Le formulaire est dans l'en-tête, les villes défilent
 * dessous ; puis « Paris » rempli de sa photo, et le pourquoi en deux chiffres.
 */
export async function CitiesPageContent({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "pages.cities" });
  const cities = t.raw("next.cities") as string[];
  const loop = [...cities, ...cities];

  return (
    <>
      {/* En-tête : titre, formulaire, villes qui défilent */}
      <section className="flex min-h-[calc(100svh-72px)] flex-col justify-between overflow-hidden bg-blue pt-[calc(var(--section-padding-y)*0.8)]">
        <div className="container-main text-center">
          <h1
            data-anim="words"
            className="display mx-auto max-w-5xl text-[clamp(3.75rem,10vw,9.5rem)] text-ink"
          >
            <SplitWords text={t("hero.title")} />
          </h1>
          <p data-anim="up" data-delay="0.3" className="mt-8 text-xl text-ink">
            {t("hero.text")}
          </p>
          <div
            data-anim="up"
            data-delay="0.45"
            className="mt-10 flex justify-center"
          >
            <CityForm
              label={t("form.label")}
              placeholder={t("form.placeholder")}
              button={t("form.button")}
              subject={t.raw("form.subject") as string}
              body={t.raw("form.body") as string}
            />
          </div>
        </div>
        <div className="mt-20 pb-10" aria-hidden>
          <div className="marquee flex w-max gap-12">
            {loop.map((city, index) => (
              <span
                key={`${city}-${index}`}
                className={`display whitespace-nowrap text-[clamp(3.5rem,8vw,7rem)] ${CITY_TONES[index % CITY_TONES.length]}`}
              >
                {city}
              </span>
            ))}
          </div>
        </div>
        <p className="sr-only">{cities.join(", ")}</p>
      </section>

      {/* Paris : le mot rempli de la photo */}
      <section className="overflow-hidden bg-white py-[var(--section-padding-y)]">
        <div className="container-main text-center">
          <p
            data-anim="up"
            className="inline-flex items-center gap-3 rounded-full bg-green px-5 py-2 font-medium text-ink"
          >
            <span
              className="h-2.5 w-2.5 animate-pulse rounded-full bg-white"
              aria-hidden
            />
            {t("now.label")}
          </p>
          <p
            data-anim="up"
            className="display mt-6 bg-cover bg-center bg-clip-text text-[clamp(7rem,30vw,28rem)] leading-[0.9] text-transparent"
            style={{ backgroundImage: `url(${PARIS_TEXTURE})` }}
          >
            {t("now.city")}
          </p>
          <p data-anim="up" className="mt-4 text-xl text-ink">
            {t("now.text")}
          </p>
        </div>
      </section>

      {/* Pourquoi : deux chiffres face à face */}
      <section className="bg-cream py-[var(--section-padding-y)]">
        <div className="container-main">
          <h2
            data-anim="words"
            className="display text-center text-[clamp(3rem,7vw,6rem)] text-ink"
          >
            <SplitWords text={t("why.title")} />
          </h2>
          <div data-anim="stagger" className="mt-16 grid gap-4 lg:grid-cols-2">
            {(["spread", "dense"] as const).map((key) => {
              const [count, where, result] = t.raw(`why.${key}`) as string[];
              return (
                <div
                  key={key}
                  className={`rounded-[2rem] p-10 text-center sm:p-14 ${key === "dense" ? "bg-green" : "bg-white"}`}
                >
                  <p className="display text-[clamp(2.75rem,5vw,4.5rem)] text-ink">
                    {count}
                  </p>
                  <p className="mt-2 text-lg text-ink/70">{where}</p>
                  <p
                    className={`display mt-10 text-[clamp(3.5rem,7vw,6.5rem)] ${key === "dense" ? "text-ink" : "text-ink/25"}`}
                  >
                    = {result}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* En attendant : trois phrases */}
      <section className="bg-yellow py-[var(--section-padding-y)]">
        <div className="container-main text-center">
          <h2
            data-anim="words"
            className="display text-[clamp(3rem,7vw,6rem)] text-ink"
          >
            <SplitWords text={t("meanwhile.title")} />
          </h2>
          <ul
            data-anim="stagger"
            className="mt-12 flex flex-col items-center gap-3"
          >
            {(t.raw("meanwhile.items") as string[]).map((item) => (
              <li
                key={item}
                className="rounded-full bg-white px-7 py-4 text-lg font-medium text-ink sm:text-xl"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
