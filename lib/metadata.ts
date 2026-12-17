import type { Metadata } from "next";
import type { Locale } from "@/i18n/routing";
import { APP_STORE_ID, SITE_NAME, SITE_URL } from "@/lib/site";

type CreateMetadataOptions = {
  title: string;
  description: string;
  locale: Locale;
  /** Chemin sans préfixe de langue, ex. `/safety` */
  path?: string;
  /** Titre complet, sans « · Connect Now » ajouté */
  absoluteTitle?: boolean;
  noIndex?: boolean;
};

export function localizedPath(locale: Locale, path = "") {
  if (locale === "fr") return path || "/";
  return `/en${path}`;
}

export function createMetadata({
  title,
  description,
  locale,
  path = "",
  absoluteTitle = false,
  noIndex = false,
}: CreateMetadataOptions): Metadata {
  const url = localizedPath(locale, path);
  const fullTitle = absoluteTitle ? title : `${title} · ${SITE_NAME}`;
  // Image d'aperçu générée par app/[locale]/opengraph-image.tsx
  const ogImage = {
    url: locale === "fr" ? "/opengraph-image" : "/en/opengraph-image",
    width: 1200,
    height: 630,
    alt: SITE_NAME,
  };

  return {
    metadataBase: new URL(SITE_URL),
    title: { absolute: fullTitle },
    description,
    applicationName: SITE_NAME,
    alternates: {
      canonical: url,
      languages: {
        fr: localizedPath("fr", path),
        en: localizedPath("en", path),
        "x-default": localizedPath("fr", path),
      },
    },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title: fullTitle,
      description,
      url,
      locale: locale === "fr" ? "fr_FR" : "en_US",
      alternateLocale: locale === "fr" ? ["en_US"] : ["fr_FR"],
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage.url],
    },
    // Bannière « Ouvrir dans l'App Store » sur iPhone
    itunes: { appId: APP_STORE_ID },
    robots: noIndex
      ? { index: false, follow: true }
      : { index: true, follow: true, "max-image-preview": "large" },
  };
}
