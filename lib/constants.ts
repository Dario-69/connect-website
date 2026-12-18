import type { NavItem } from "@/types";

/** Palette Connect Now v3 : jaune primaire, les trois autres sans rôle fixe. */
export const colors = {
  yellow: "#FEC410",
  blue: "#3898EC",
  green: "#57A16C",
  red: "#F04C59",
  ink: "#111113",
  cream: "#FFF8E5",
  white: "#FFFFFF",
} as const;

export const APP_STORE_URL = "https://apps.apple.com/app/id6450648447";
export const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.datkominformatics.connect";
export const HELP_EMAIL = "hello@connectnow.fr";
export const PRIVACY_EMAIL = "hello@connectnow.fr";
/** Numéros d'urgence en France */
export const EMERGENCY = { police: "17", europe: "112", sms: "114" } as const;

export const MAIN_NAV: NavItem[] = [
  { key: "howItWorks", href: "/#comment-ca-marche" },
  { key: "safety", href: "/safety" },
  { key: "help", href: "/help" },
];

export const FOOTER_APP_NAV: NavItem[] = [
  { key: "howItWorks", href: "/#comment-ca-marche" },
  { key: "safety", href: "/safety" },
  { key: "help", href: "/help" },
  { key: "download", href: "/download" },
];

export const FOOTER_COMPANY_NAV: NavItem[] = [
  { key: "about", href: "/about" },
  { key: "press", href: "/press" },
  { key: "cities", href: "/cities" },
];

export const FOOTER_LEGAL_NAV: NavItem[] = [
  { key: "privacy", href: "/privacy" },
  { key: "terms", href: "/terms" },
  { key: "legal", href: "/legal-notice" },
  { key: "childSafety", href: "/child-safety" },
  { key: "deleteAccount", href: "/delete-account" },
];

export const motion = {
  duration: {
    fast: 0.2,
    normal: 0.5,
    slow: 0.8,
  },
  ease: {
    out: [0.22, 1, 0.36, 1] as const,
    inOut: [0.65, 0, 0.35, 1] as const,
  },
} as const;
