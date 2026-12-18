import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { SplitWords } from "@/components/motion/SplitWords";
import type { LegalDocument, LegalPageKey } from "@/types/legal";

const TOKEN =
  /([\w.+-]+@[\w-]+\.[\w.]+|https?:\/\/[^\s]+|www\.[\w-]+\.[a-z]{2,}[^\s]*)/g;
const linkClass =
  "font-medium text-ink underline decoration-yellow decoration-2 underline-offset-4 hover:decoration-ink";

/** Les documents, pour passer de l'un à l'autre depuis l'en-tête. */
const DOCUMENTS: { key: LegalPageKey; href: string }[] = [
  { key: "privacy", href: "/privacy" },
  { key: "terms", href: "/terms" },
  { key: "mentions", href: "/legal-notice" },
  { key: "childSafety", href: "/child-safety" },
];

const NUMBER_TONES = ["bg-yellow", "bg-blue", "bg-red", "bg-green"];

/** Rend les emails et adresses web cliquables. */
function Linkify({ text }: { text: string }) {
  return (
    <>
      {text.split(TOKEN).map((part, index) => {
        if (index % 2 === 0) return part;
        const href = part.includes("@")
          ? `mailto:${part}`
          : part.startsWith("http")
            ? part
            : `https://${part}`;
        const external = !part.includes("@");
        return (
          <a
            key={index}
            href={href}
            className={linkClass}
            {...(external
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
          >
            {part}
          </a>
        );
      })}
    </>
  );
}

const slug = (index: number) => `section-${index + 1}`;

/**
 * Pages légales : on y vient pour chercher une réponse précise. Onglets entre les trois documents,
 * sommaire numéroté (collant sur ordinateur, repliable sur mobile), chaque partie avec son numéro en couleur.
 * Le texte juridique reste complet.
 */
export async function LegalLayout({
  title,
  lastUpdated,
  intro,
  sections,
  locale,
  current,
}: LegalDocument & { locale: string; current: LegalPageKey }) {
  const t = await getTranslations({ locale, namespace: "pages.legal" });

  const toc = (
    <ol className="space-y-1">
      {sections.map((section, index) => (
        <li key={section.title}>
          <a
            href={`#${slug(index)}`}
            className="flex items-baseline gap-3 rounded-2xl px-3 py-2 text-base leading-snug text-ink/70 transition-colors hover:bg-cream hover:text-ink"
          >
            <span className="w-6 shrink-0 text-sm font-medium text-ink/40">
              {index + 1}
            </span>
            {section.title}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <>
      <section className="bg-white pb-16 pt-[calc(var(--section-padding-y)*0.6)]">
        <div className="container-main max-lg:text-center">
          <nav
            data-anim="up"
            aria-label={t("toc")}
            className="inline-flex flex-wrap justify-center gap-1 rounded-full bg-cream p-1.5"
          >
            {DOCUMENTS.map((doc) => (
              <Link
                key={doc.key}
                href={doc.href}
                aria-current={doc.key === current ? "page" : undefined}
                className={`rounded-full px-5 py-2.5 text-sm font-medium transition-colors sm:text-base ${
                  doc.key === current
                    ? "bg-ink text-white"
                    : "text-ink hover:bg-white"
                }`}
              >
                {t(`${doc.key}.meta.title`)}
              </Link>
            ))}
          </nav>
          <h1
            data-anim="words"
            className="display mx-auto mt-14 max-w-5xl text-[clamp(3.25rem,8vw,7rem)] text-ink lg:mx-0"
          >
            <SplitWords text={title} />
          </h1>
          <p
            data-anim="up"
            data-delay="0.3"
            className="mt-8 inline-flex rounded-full bg-yellow px-4 py-1.5 text-sm font-medium text-ink"
          >
            {lastUpdated}
          </p>
          {intro ? (
            <p
              data-anim="up"
              data-delay="0.4"
              className="mx-auto mt-8 max-w-2xl text-xl leading-snug text-ink lg:mx-0"
            >
              {intro}
            </p>
          ) : null}
        </div>
      </section>

      <section className="bg-white pb-[var(--section-padding-y)]">
        <div className="container-main grid gap-12 lg:grid-cols-[300px_1fr] lg:gap-20">
          {/* Sommaire : repliable sur mobile, collant sur ordinateur */}
          <details className="group rounded-3xl bg-cream p-2 lg:hidden">
            <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 font-medium text-ink [&::-webkit-details-marker]:hidden">
              {t("toc")}
              <span
                className="text-xl transition-transform group-open:rotate-45"
                aria-hidden
              >
                +
              </span>
            </summary>
            <div className="pb-2">{toc}</div>
          </details>
          <nav
            aria-label={t("toc")}
            className="hidden rounded-3xl bg-cream p-3 lg:sticky lg:top-28 lg:block lg:max-h-[calc(100svh-8rem)] lg:self-start lg:overflow-y-auto"
          >
            {toc}
          </nav>

          <div className="max-w-2xl space-y-16">
            {sections.map((section, index) => (
              <section
                key={section.title}
                id={slug(index)}
                data-anim="up"
                className="scroll-mt-28"
              >
                <div className="flex items-center gap-4">
                  <span
                    className={`display flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-2xl text-ink ${NUMBER_TONES[index % NUMBER_TONES.length]}`}
                    aria-hidden
                  >
                    {index + 1}
                  </span>
                  <h2 className="display text-3xl text-ink sm:text-4xl">
                    {section.title}
                  </h2>
                </div>
                <div className="mt-6 space-y-5 text-lg leading-relaxed text-ink/80">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>
                      <Linkify text={paragraph} />
                    </p>
                  ))}
                  {section.items?.length ? (
                    <ul className="space-y-3 rounded-3xl bg-cream p-6 sm:p-8">
                      {section.items.map((item) => (
                        <li key={item} className="flex gap-4">
                          <span
                            className="mt-[0.6em] h-2 w-2 shrink-0 rounded-full bg-ink"
                            aria-hidden
                          />
                          <span>
                            <Linkify text={item} />
                          </span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  {section.paragraphsAfter?.map((paragraph) => (
                    <p key={paragraph}>
                      <Linkify text={paragraph} />
                    </p>
                  ))}
                  {section.link ? (
                    <p>
                      <Link href={section.link.href} className={linkClass}>
                        {section.link.label} →
                      </Link>
                    </p>
                  ) : null}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
