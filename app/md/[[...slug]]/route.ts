import { pageMarkdown } from "@/lib/agent-content";
import { INDEXED_PATHS } from "@/lib/site";
import type { Locale } from "@/i18n/routing";

/**
 * Version Markdown des pages. Le middleware y envoie les requêtes `Accept: text/markdown`
 * (ex. /en/safety → /md/en/safety) ; l'adresse /md/… reste aussi lisible directement.
 */
export const dynamic = "force-static";

export function generateStaticParams() {
  return (["fr", "en"] as const).flatMap((locale) =>
    INDEXED_PATHS.map((path) => {
      const parts = path.split("/").filter(Boolean);
      return { slug: locale === "fr" ? parts : ["en", ...parts] };
    }),
  );
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug?: string[] }> },
) {
  const { slug = [] } = await params;
  const locale: Locale = slug[0] === "en" ? "en" : "fr";
  const parts = slug[0] === "en" || slug[0] === "fr" ? slug.slice(1) : slug;
  const path = parts.length ? `/${parts.join("/")}` : "";
  const markdown = pageMarkdown(locale, path);

  if (!markdown) {
    return new Response("# 404\n\nPage introuvable / Page not found.\n", {
      status: 404,
      headers: { "Content-Type": "text/markdown; charset=utf-8" },
    });
  }
  return new Response(markdown, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Vary: "Accept",
      "X-Robots-Tag": "noindex",
    },
  });
}
