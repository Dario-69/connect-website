import fr from "@/messages/fr.json";
import en from "@/messages/en.json";
import privacyFr from "@/content/legal/fr/privacy.json";
import privacyEn from "@/content/legal/en/privacy.json";
import termsFr from "@/content/legal/fr/terms.json";
import termsEn from "@/content/legal/en/terms.json";
import noticeFr from "@/content/legal/fr/legal-notice.json";
import noticeEn from "@/content/legal/en/legal-notice.json";
import childFr from "@/content/legal/fr/child-safety.json";
import childEn from "@/content/legal/en/child-safety.json";
import { APP_STORE_URL, HELP_EMAIL, PLAY_STORE_URL } from "@/lib/constants";
import { localizedPath } from "@/lib/metadata";
import { INDEXED_PATHS, SITE_NAME, SITE_URL } from "@/lib/site";
import type { LegalDocument } from "@/types/legal";
import type { Locale } from "@/i18n/routing";

/**
 * Versions texte du site pour les agents (Markdown, llms.txt).
 * Tout vient des mêmes fichiers que les pages : messages/*.json et content/legal.
 */

type Json = string | number | boolean | null | Json[] | { [key: string]: Json };

const MESSAGES = { fr, en } as unknown as Record<Locale, Record<string, Json>>;

const LEGAL: Record<Locale, Record<string, LegalDocument>> = {
  fr: { "/privacy": privacyFr, "/terms": termsFr, "/legal-notice": noticeFr, "/child-safety": childFr },
  en: { "/privacy": privacyEn, "/terms": termsEn, "/legal-notice": noticeEn, "/child-safety": childEn },
};

/** Chemin (sans langue) → clé dans `pages` des messages. */
const PAGE_KEYS: Record<string, string> = {
  "/safety": "safety",
  "/help": "help",
  "/download": "download",
  "/delete-account": "deleteAccount",
  "/about": "about",
  "/press": "press",
  "/cities": "cities",
};

/** Clés d'interface sans intérêt pour un lecteur (libellés de bouton, objets de mail…). */
const SKIPPED_KEYS = new Set([
  "meta",
  "mailSubject",
  "copied",
  "copy",
  "form",
  "chat",
]);

/** Une phrase qui finit par « à » / « at » attend l'adresse mail, ajoutée par la page sur le site. */
const withEmail = (text: string) =>
  / (à|at)$/.test(text) ? `${text} ${HELP_EMAIL}` : text;

const clean = (text: string) =>
  text
    .replace(/\{[a-z]+\}/gi, "")
    .replace(/\s+/g, " ")
    .trim();

/** Parcourt un bloc de messages dans l'ordre et l'écrit en Markdown lisible. */
function walk(value: Json, level: number, out: string[]) {
  if (typeof value === "string") {
    const text = withEmail(clean(value));
    if (text) out.push(text, "");
    return;
  }
  if (Array.isArray(value)) {
    const pairs = value.every((v) => Array.isArray(v) && v.length === 2);
    if (pairs) {
      // Questions/réponses : [question, réponse]
      for (const pair of value as string[][]) {
        out.push(`**${clean(pair[0])}**`, "", clean(pair[1]), "");
      }
      return;
    }
    if (value.every((v) => typeof v === "string")) {
      for (const item of value as string[]) out.push(`- ${clean(item)}`);
      out.push("");
      return;
    }
    for (const item of value) walk(item, level, out);
    return;
  }
  if (value && typeof value === "object") {
    const { title, ...rest } = value as Record<string, Json>;
    if (typeof title === "string") {
      out.push(`${"#".repeat(Math.min(level, 4))} ${clean(title)}`, "");
    }
    for (const [key, child] of Object.entries(rest)) {
      if (SKIPPED_KEYS.has(key)) continue;
      walk(child, typeof title === "string" ? level + 1 : level, out);
    }
  }
}

function legalMarkdown(doc: LegalDocument, out: string[]) {
  out.push(`# ${doc.title}`, "", doc.lastUpdated, "");
  if (doc.intro) out.push(doc.intro, "");
  for (const section of doc.sections) {
    out.push(`## ${section.title}`, "");
    for (const p of section.paragraphs) out.push(p, "");
    if (section.items?.length) {
      for (const item of section.items) out.push(`- ${item}`);
      out.push("");
    }
    for (const p of section.paragraphsAfter ?? []) out.push(p, "");
  }
}

function footer(locale: Locale, path: string, out: string[]) {
  const fr = locale === "fr";
  out.push(
    "---",
    "",
    `- ${fr ? "Page" : "Page"} : ${SITE_URL}${localizedPath(locale, path)}`,
    `- App Store : ${APP_STORE_URL}`,
    `- Google Play : ${PLAY_STORE_URL}`,
    `- Contact : ${HELP_EMAIL}`,
    "",
  );
}

/** Version Markdown d'une page, ou null si la page n'existe pas. */
export function pageMarkdown(locale: Locale, path: string): string | null {
  const messages = MESSAGES[locale];
  const out: string[] = [];

  if (path === "") {
    const meta = messages.metadata as Record<string, string>;
    out.push(`# ${SITE_NAME}`, "", `> ${meta.description}`, "");
    walk(messages.home, 2, out);
  } else if (LEGAL[locale][path]) {
    legalMarkdown(LEGAL[locale][path], out);
  } else if (PAGE_KEYS[path]) {
    const page = (messages.pages as Record<string, Record<string, Json>>)[
      PAGE_KEYS[path]
    ];
    const meta = page.meta as Record<string, string>;
    out.push(`# ${meta.title}`, "", `> ${meta.description}`, "");
    walk(page, 2, out);
  } else {
    return null;
  }

  footer(locale, path, out);
  return out.join("\n").replace(/\n{3,}/g, "\n\n");
}

function pageTitle(locale: Locale, path: string) {
  if (path === "") return locale === "fr" ? "Accueil" : "Home";
  if (LEGAL[locale][path]) return LEGAL[locale][path].title;
  const page = (MESSAGES[locale].pages as Record<string, Record<string, Json>>)[
    PAGE_KEYS[path]
  ];
  return (page.meta as Record<string, string>).title;
}

function pageDescription(locale: Locale, path: string) {
  if (path === "" || LEGAL[locale][path]) return null;
  const page = (MESSAGES[locale].pages as Record<string, Record<string, Json>>)[
    PAGE_KEYS[path]
  ];
  return (page.meta as Record<string, string>).description;
}

/** llms.txt : résumé du site et liens vers ses pages (https://llmstxt.org). */
export function llmsTxt(): string {
  const meta = MESSAGES.fr.metadata as Record<string, string>;
  const out = [
    `# ${SITE_NAME}`,
    "",
    `> ${meta.description}`,
    "",
    "Connect Now est une application mobile gratuite (iOS et Android) réservée aux 18 ans et plus. On indique quand on est libre ; l'app forme un groupe de 3 à 6 personnes à proximité, choisit l'heure et un lieu public, et ouvre un chat de groupe qui s'efface 24 h après la sortie. Ce n'est pas une app de rencontre : pas de swipe, pas de profils à juger, pas de messages privés.",
    "",
    "Connect Now is a free mobile app (iOS and Android) for people aged 18 and over. You say when you're free; the app forms a group of 3 to 6 people nearby, picks the time and a public place, and opens a group chat that disappears 24 hours after the outing. It is not a dating app.",
    "",
    "Chaque page existe aussi en Markdown : envoyez l'en-tête `Accept: text/markdown`. / Every page is also available as Markdown with the `Accept: text/markdown` header.",
    "",
  ];

  for (const locale of ["fr", "en"] as const) {
    out.push(
      locale === "fr" ? "## Pages (français)" : "## Pages (English)",
      "",
    );
    for (const path of INDEXED_PATHS) {
      const description = pageDescription(locale, path);
      out.push(
        `- [${pageTitle(locale, path)}](${SITE_URL}${localizedPath(locale, path)})${description ? `: ${description}` : ""}`,
      );
    }
    out.push("");
  }

  out.push(
    "## Télécharger / Download",
    "",
    `- [App Store](${APP_STORE_URL})`,
    `- [Google Play](${PLAY_STORE_URL})`,
    "",
    "## Contact",
    "",
    `- [${HELP_EMAIL}](mailto:${HELP_EMAIL})`,
    "",
  );
  return out.join("\n");
}
