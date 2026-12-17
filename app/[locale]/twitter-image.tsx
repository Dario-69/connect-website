import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { routing } from "@/i18n/routing";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Connect Now";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

const TEXT = {
  fr: { line1: "T'es libre ?", line2: "On s'occupe du reste.", sub: "Sorties en petit groupe, près de chez toi." },
  en: { line1: "Free?", line2: "We'll handle the rest.", sub: "Small-group outings, close to you." },
} as const;

/** Image d'aperçu des liens (réseaux, messageries), une par langue. */
export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const text = TEXT[locale === "en" ? "en" : "fr"];
  const root = process.cwd();
  const [tusker, haas, photo] = await Promise.all([
    readFile(path.join(root, "public/fonts/tusker/semibold.ttf")),
    readFile(path.join(root, "public/fonts/neuehaas/medium.ttf")),
    readFile(path.join(root, "public/images/photos/hero-toast.jpg")),
  ]);
  const photoSrc = `data:image/jpeg;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#FEC410" }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: 760,
            padding: "56px 64px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ display: "flex", gap: 6 }}>
              <div style={{ width: 22, height: 22, borderRadius: 11, background: "#3898EC" }} />
              <div style={{ width: 22, height: 22, borderRadius: 11, background: "#111113" }} />
              <div style={{ width: 22, height: 22, borderRadius: 11, background: "#F04C59" }} />
            </div>
            <div style={{ fontFamily: "Tusker", fontSize: 40, color: "#111113" }}>Connect Now</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                fontFamily: "Tusker",
                fontSize: 116,
                lineHeight: 1.04,
                letterSpacing: -2,
                textTransform: "uppercase",
                color: "#111113",
              }}
            >
              {text.line1}
            </div>
            <div
              style={{
                fontFamily: "Tusker",
                fontSize: 116,
                lineHeight: 1.04,
                letterSpacing: -2,
                textTransform: "uppercase",
                color: "#111113",
              }}
            >
              {text.line2}
            </div>
          </div>
          <div style={{ fontFamily: "Haas", fontSize: 30, color: "#111113" }}>{text.sub}</div>
        </div>
        <img src={photoSrc} alt="" width={440} height={630} style={{ objectFit: "cover" }} />
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Tusker", data: tusker, weight: 600, style: "normal" },
        { name: "Haas", data: haas, weight: 500, style: "normal" },
      ],
    },
  );
}
