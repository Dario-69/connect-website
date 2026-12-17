"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";

export function LocaleSwitcher({ className }: { className?: string }) {
  const locale = useLocale() as Locale;
  const router = useRouter();
  const pathname = usePathname();

  return (
    <div
      className={cn("inline-flex items-center rounded-full border border-line bg-white p-1", className)}
      role="group"
      aria-label="Language"
    >
      {routing.locales.map((loc) => (
        <button
          key={loc}
          type="button"
          onClick={() => loc !== locale && router.replace(pathname, { locale: loc })}
          className={cn(
            "flex-1 rounded-full px-3 py-1 text-xs font-medium uppercase tracking-wide transition-colors",
            locale === loc ? "bg-ink text-white" : "text-ink/60 hover:text-ink",
          )}
          aria-pressed={locale === loc}
        >
          {loc}
        </button>
      ))}
    </div>
  );
}
