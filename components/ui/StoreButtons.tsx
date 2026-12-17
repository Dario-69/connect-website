"use client";

import { useTranslations } from "next-intl";
import { APP_STORE_URL, PLAY_STORE_URL } from "@/lib/constants";
import { cn } from "@/lib/utils";

function AppleIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M16.37 12.6c-.02-2.24 1.83-3.32 1.91-3.37-1.04-1.52-2.66-1.73-3.24-1.75-1.38-.14-2.69.81-3.39.81-.7 0-1.78-.79-2.92-.77-1.5.02-2.89.87-3.66 2.22-1.56 2.71-.4 6.72 1.12 8.92.74 1.08 1.63 2.29 2.79 2.24 1.12-.04 1.54-.72 2.89-.72s1.73.72 2.91.7c1.2-.02 1.96-1.1 2.7-2.18.85-1.25 1.2-2.46 1.22-2.52-.03-.01-2.34-.9-2.33-3.58zM14.14 6.02c.62-.75 1.03-1.78.92-2.82-.89.04-1.96.59-2.6 1.34-.57.66-1.07 1.71-.94 2.73.99.08 2-.5 2.62-1.25z" />
    </svg>
  );
}

function PlayIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className}>
      <path fill="#3898EC" d="M3.6 2.3 13.4 12l-9.8 9.7c-.35-.2-.6-.6-.6-1.1V3.4c0-.5.25-.9.6-1.1z" />
      <path fill="#57A16C" d="m16.8 8.6-3.4 3.4-9.8-9.7c.3-.2.8-.2 1.2 0l12 6.3z" />
      <path fill="#F04C59" d="m16.8 15.4-12 6.3c-.4.2-.9.2-1.2 0l9.8-9.7 3.4 3.4z" />
      <path fill="#FEC410" d="m20.4 13.3-3.6 2.1-3.4-3.4 3.4-3.4 3.6 2.1c.9.5.9 2.1 0 2.6z" />
    </svg>
  );
}

type StoreButtonsProps = {
  className?: string;
  /** "light" sur fond clair, "onYellow" sur fond jaune */
  tone?: "light" | "onYellow";
};

export function StoreButtons({ className, tone = "light" }: StoreButtonsProps) {
  const t = useTranslations("common.stores");

  const base =
    "group inline-flex h-14 items-center gap-3 rounded-full px-6 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2";
  const look =
    tone === "onYellow"
      ? "bg-ink text-white hover:bg-white hover:text-ink"
      : "bg-ink text-white hover:bg-yellow hover:text-ink";

  return (
    <div className={cn("flex flex-wrap items-center justify-center gap-3 lg:justify-start", className)}>
      <a href={APP_STORE_URL} className={cn(base, look)} target="_blank" rel="noopener noreferrer">
        <AppleIcon className="h-7 w-7" />
        <span className="flex flex-col items-start leading-none">
          <span className="text-[11px] opacity-70">{t("appleLabel")}</span>
          <span className="mt-1 text-lg font-medium">App Store</span>
        </span>
      </a>
      <a href={PLAY_STORE_URL} className={cn(base, look)} target="_blank" rel="noopener noreferrer">
        <PlayIcon className="h-6 w-6" />
        <span className="flex flex-col items-start leading-none">
          <span className="text-[11px] opacity-70">{t("googleLabel")}</span>
          <span className="mt-1 text-lg font-medium">Google Play</span>
        </span>
      </a>
    </div>
  );
}
