import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

/** Anciennes adresses → nouvelles (301), en français et en anglais. */
const MOVED: Record<string, string> = {
  "/telecharger": "/download",
  "/support": "/help",
  "/aide": "/help",
  "/securite": "/safety",
  "/supprimer-mon-compte": "/delete-account",
  "/cgu": "/terms",
  "/mentions-legales": "/legal-notice",
  "/politique-confidentialite": "/privacy",
  "/a-propos": "/about",
  "/presse": "/press",
  "/bientot": "/cities",
  "/villes": "/cities",
  // Pages de l'ancien site (avant la v3)
  "/parcours": "/",
  "/parcours/:stade": "/",
  "/fonctionnalites": "/",
  "/pourquoi-connect-now": "/",
  "/temoignages": "/",
  "/universites": "/",
};

const nextConfig: NextConfig = {
  images: {
    qualities: [75, 90],
    // Moins de tailles proposées = des srcset plus courts dans chaque page.
    deviceSizes: [640, 828, 1080, 1440, 1920, 2560, 3840],
    imageSizes: [96, 256, 384],
    formats: ["image/avif", "image/webp"],
    // En développement, l'optimiseur de Next bloque une taille d'image pour de bon quand un
    // rechargement interrompt sa conversion : on sert les photos telles quelles. La production
    // garde l'optimisation (AVIF/WebP, tailles adaptées).
    unoptimized: process.env.NODE_ENV === "development",
  },
  async redirects() {
    return Object.entries(MOVED).flatMap(([from, to]) => [
      { source: from, destination: to, permanent: true },
      {
        source: `/en${from}`,
        destination: `/en${to === "/" ? "" : to}`,
        permanent: true,
      },
    ]);
  },
  async rewrites() {
    // Liens de sortie partagés depuis l'app : connectnow.fr/s/CODE
    return [{ source: "/s/:code", destination: "/s/index.html" }];
  },
  async headers() {
    return [
      {
        source: "/.well-known/apple-app-site-association",
        headers: [{ key: "Content-Type", value: "application/json" }],
      },
      {
        source: "/s/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
    ];
  },
};

export default withNextIntl(nextConfig);
