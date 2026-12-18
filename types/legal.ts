export type LegalSection = {
  title: string;
  paragraphs: string[];
  items?: string[];
  paragraphsAfter?: string[];
  /** Lien interne affiché sous la section */
  link?: { href: string; label: string };
};

export type LegalDocument = {
  title: string;
  lastUpdated: string;
  intro?: string;
  sections: LegalSection[];
};

/** Clé dans `pages.legal` (méta) */
export type LegalPageKey = "mentions" | "privacy" | "terms" | "childSafety";
