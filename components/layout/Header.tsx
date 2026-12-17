"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { LocaleSwitcher } from "@/components/layout/LocaleSwitcher";
import { Logo } from "@/components/layout/Logo";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { LinkButton } from "@/components/ui/Button";
import { MAIN_NAV } from "@/lib/constants";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

export function Header({ className }: { className?: string }) {
  const tNav = useTranslations("nav");
  const tCommon = useTranslations("common");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-[background-color,border-color] duration-300",
        scrolled ? "bg-white/90 shadow-[0_1px_0_rgba(17,17,19,0.06)] backdrop-blur-md" : "bg-white",
        className,
      )}
    >
      <div className="flex h-[72px] w-full items-center justify-between px-[clamp(1.25rem,3vw,2.5rem)]">
        <Logo />

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {MAIN_NAV.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              className="text-sm font-medium text-ink/70 transition-colors hover:text-ink"
            >
              {tNav(item.key)}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <LocaleSwitcher className="hidden md:inline-flex" />
          <LinkButton href="/download" size="sm" className="hidden md:inline-flex">
            {tCommon("downloadApp")}
          </LinkButton>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
