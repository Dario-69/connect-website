export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://connectnow.fr"
).replace(/\/$/, "");

export const SITE_NAME = "Connect Now";

export const APP_STORE_ID = "6450648447";
export const ANDROID_PACKAGE = "com.datkominformatics.connect";

export const BRAND_ASSETS = {
  logo: "/brand/logo.svg",
  icon: "/icon.png",
} as const;

export const PUBLISHER = {
  name: "Datkom Informatics",
} as const;

/** Pages indexées, sans le préfixe de langue. */
export const INDEXED_PATHS = [
  "",
  "/safety",
  "/help",
  "/download",
  "/delete-account",
  "/about",
  "/press",
  "/cities",
  "/privacy",
  "/terms",
  "/legal-notice",
  "/child-safety",
] as const;

export const THEME_COLOR = "#FEC410";
