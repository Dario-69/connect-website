import type { MetadataRoute } from "next";
import { localizedPath } from "@/lib/metadata";
import { INDEXED_PATHS, SITE_URL } from "@/lib/site";

const PRIORITY: Record<string, number> = {
  "": 1,
  "/safety": 0.8,
  "/help": 0.8,
  "/download": 0.7,
  "/delete-account": 0.4,
};

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return INDEXED_PATHS.flatMap((path) =>
    (["fr", "en"] as const).map((locale) => ({
      url: `${SITE_URL}${localizedPath(locale, path)}`,
      lastModified,
      changeFrequency: path === "" ? ("weekly" as const) : ("monthly" as const),
      priority: (PRIORITY[path] ?? 0.3) * (locale === "fr" ? 1 : 0.9),
      alternates: {
        languages: {
          fr: `${SITE_URL}${localizedPath("fr", path)}`,
          en: `${SITE_URL}${localizedPath("en", path)}`,
        },
      },
    })),
  );
}
