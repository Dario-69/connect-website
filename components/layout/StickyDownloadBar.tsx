"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { LinkButton } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

/** Barre de téléchargement mobile, visible une fois le hero dépassé. */
export function StickyDownloadBar() {
  const t = useTranslations("common");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur transition-transform duration-300 md:hidden",
        visible ? "translate-y-0" : "translate-y-full",
      )}
    >
      <LinkButton href="/download" className="w-full">
        {t("downloadApp")}
      </LinkButton>
    </div>
  );
}
