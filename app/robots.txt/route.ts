import { SITE_URL } from "@/lib/site";

/**
 * robots.txt écrit à la main pour pouvoir déclarer les Content Signals
 * (https://contentsignals.org) : indexation et réponses IA oui, entraînement de modèles non.
 */
export const dynamic = "force-static";

export function GET() {
  const body = [
    "User-Agent: *",
    "Content-Signal: search=yes, ai-input=yes, ai-train=no",
    "Allow: /",
    "Disallow: /s/",
    "Disallow: /md/",
    "",
    `Host: ${SITE_URL}`,
    `Sitemap: ${SITE_URL}/sitemap.xml`,
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
