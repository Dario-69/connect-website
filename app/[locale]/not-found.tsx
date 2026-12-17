import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export default function NotFound() {
  const t = useTranslations("nav");

  return (
    <div className="container-main flex min-h-[50vh] flex-col items-center justify-center text-center">
      <h1 className="font-heading display text-8xl text-ink">404</h1>
      <p className="mt-4 text-ink/70">Page introuvable / Page not found</p>
      <Link
        href="/"
        className="mt-8 inline-flex h-12 items-center rounded-full bg-yellow px-7 text-sm font-medium text-ink hover:bg-ink hover:text-yellow transition-colors"
      >
        {t("home")}
      </Link>
    </div>
  );
}
