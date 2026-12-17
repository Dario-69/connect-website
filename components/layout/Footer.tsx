"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Logo } from "@/components/layout/Logo";
import { FOOTER_APP_NAV, FOOTER_COMPANY_NAV, FOOTER_LEGAL_NAV, HELP_EMAIL } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Footer({ className }: { className?: string }) {
  const t = useTranslations("footer");
  const tNav = useTranslations("nav");
  const tCommon = useTranslations("common");

  const linkClass = "text-base text-ink/75 transition-colors hover:text-ink";

  return (
    <footer className={cn("overflow-hidden bg-cream", className)}>
      <div className="w-full px-[clamp(1.25rem,3vw,2.5rem)] pt-24">
        <div className="flex flex-col gap-16 max-lg:items-center max-lg:text-center lg:flex-row lg:justify-between">
          <div className="flex max-w-sm flex-col max-lg:items-center">
            <Logo />
            <p className="mt-6 text-lg text-ink">{tCommon("slogan")}</p>
            <a
              href={`mailto:${HELP_EMAIL}`}
              className="mt-3 inline-block font-medium text-ink underline decoration-yellow decoration-[3px] underline-offset-4 hover:decoration-ink"
            >
              {HELP_EMAIL}
            </a>
          </div>

          <div className="grid grid-cols-2 gap-x-12 gap-y-12 sm:flex sm:gap-20 max-lg:justify-center">
            <nav aria-label={t("appTitle")}>
              <p className="mb-4 font-medium text-ink">{t("appTitle")}</p>
              <ul className="space-y-2.5">
                {FOOTER_APP_NAV.map((item) => (
                  <li key={item.key}>
                    <Link href={item.href} className={linkClass}>
                      {tNav(item.key)}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-label={t("companyTitle")}>
              <p className="mb-4 font-medium text-ink">{t("companyTitle")}</p>
              <ul className="space-y-2.5">
                {FOOTER_COMPANY_NAV.map((item) => (
                  <li key={item.key}>
                    <Link href={item.href} className={linkClass}>
                      {tNav(item.key)}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-label={t("legalTitle")}>
              <p className="mb-4 font-medium text-ink">{t("legalTitle")}</p>
              <ul className="space-y-2.5">
                {FOOTER_LEGAL_NAV.map((item) => (
                  <li key={item.key}>
                    <Link href={item.href} className={linkClass}>
                      {t(item.key)}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-2 text-sm text-ink/60 max-sm:items-center sm:flex-row sm:justify-between">
          <p>{t("copyright", { year: new Date().getFullYear() })}</p>
          <p>{t("madeIn")}</p>
        </div>
      </div>

      {/* Le nom en très grand, posé en bas de page */}
      <p
        aria-hidden
        className="font-heading mt-8 w-full select-none whitespace-nowrap pb-[1.5vw] text-center text-[19vw] leading-[0.85] tracking-[-0.03em] text-yellow"
      >
        Connect Now
      </p>
    </footer>
  );
}
