import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { BRAND_ASSETS, SITE_NAME } from "@/lib/site";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  showWordmark?: boolean;
  tone?: "dark" | "light";
};

export function Logo({ className, showWordmark = true, tone = "dark" }: LogoProps) {
  return (
    <Link href="/" className={cn("inline-flex items-center gap-2.5", className)} aria-label={SITE_NAME}>
      <Image src={BRAND_ASSETS.logo} alt="" width={50} height={23} className="h-[22px] w-auto" priority />
      {showWordmark ? (
        <span
          className={cn(
            "font-heading text-[26px] leading-none tracking-[-0.01em]",
            tone === "dark" ? "text-ink" : "text-white",
          )}
        >
          {SITE_NAME}
        </span>
      ) : null}
    </Link>
  );
}
