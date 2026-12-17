import { APP_STORE_URL, HELP_EMAIL, PLAY_STORE_URL } from "@/lib/constants";
import { localizedPath } from "@/lib/metadata";
import type { Locale } from "@/i18n/routing";
import { PUBLISHER, SITE_NAME, SITE_URL } from "@/lib/site";

const ORG_ID = `${SITE_URL}/#organization`;
const SITE_ID = `${SITE_URL}/#website`;
const APP_ID = `${SITE_URL}/#app`;

/** Profils externes de la marque : fiches des stores, puis réseaux sociaux quand ils existent. */
const SAME_AS = [APP_STORE_URL, PLAY_STORE_URL];

export function siteGraph(locale: Locale, description: string) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORG_ID,
        name: SITE_NAME,
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/icon.png`,
          width: 1080,
          height: 1080,
        },
        image: `${SITE_URL}/icon.png`,
        description,
        slogan:
          locale === "fr"
            ? "T'es libre ? On s'occupe du reste."
            : "Free? We'll handle the rest.",
        email: HELP_EMAIL,
        foundingDate: "2023",
        areaServed: { "@type": "Country", name: "France" },
        knowsLanguage: ["fr", "en"],
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "customer support",
            email: HELP_EMAIL,
            url: `${SITE_URL}${localizedPath(locale, "/help")}`,
            availableLanguage: ["French", "English"],
            areaServed: "FR",
          },
          {
            "@type": "ContactPoint",
            contactType: "press",
            email: HELP_EMAIL,
            url: `${SITE_URL}${localizedPath(locale, "/press")}`,
            availableLanguage: ["French", "English"],
          },
        ],
        parentOrganization: {
          "@type": "Organization",
          name: PUBLISHER.name,
          address: { "@type": "PostalAddress", addressCountry: "FR" },
        },
        owns: { "@id": APP_ID },
        sameAs: SAME_AS,
      },
      {
        "@type": "WebSite",
        "@id": SITE_ID,
        url: SITE_URL,
        name: SITE_NAME,
        description,
        inLanguage: ["fr-FR", "en"],
        publisher: { "@id": ORG_ID },
      },
      {
        "@type": "MobileApplication",
        "@id": APP_ID,
        name: SITE_NAME,
        description,
        url: `${SITE_URL}${localizedPath(locale, "")}`,
        operatingSystem: "iOS, Android",
        applicationCategory: "SocialNetworkingApplication",
        contentRating: "18+",
        installUrl: [APP_STORE_URL, PLAY_STORE_URL],
        offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
        publisher: { "@id": ORG_ID },
      },
    ],
  };
}

export function faqGraph(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

export function breadcrumbGraph(
  locale: Locale,
  trail: { name: string; path: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((step, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: step.name,
      item: `${SITE_URL}${localizedPath(locale, step.path)}`,
    })),
  };
}

export function howToGraph(name: string, steps: string[]) {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name,
    step: steps.map((text, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      text,
    })),
  };
}
