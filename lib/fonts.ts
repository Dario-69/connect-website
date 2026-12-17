import localFont from "next/font/local";

/** Mêmes polices que l'app : Tusker Grotesk (titres), Neue Haas (texte). */
export const fontHeading = localFont({
  src: "../public/fonts/tusker/semibold.ttf",
  variable: "--font-heading",
  weight: "600",
  display: "swap",
  fallback: ["Impact", "system-ui", "sans-serif"],
});

export const fontBody = localFont({
  src: [
    { path: "../public/fonts/neuehaas/roman.ttf", weight: "400", style: "normal" },
    { path: "../public/fonts/neuehaas/medium.ttf", weight: "500", style: "normal" },
    { path: "../public/fonts/neuehaas/medium.ttf", weight: "700", style: "normal" },
  ],
  variable: "--font-body",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

export const fontVariables = `${fontHeading.variable} ${fontBody.variable}`;
