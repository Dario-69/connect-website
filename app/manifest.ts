import type { MetadataRoute } from "next";
import { SITE_NAME, THEME_COLOR } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: SITE_NAME,
    description: "T'es libre ? On s'occupe du reste.",
    start_url: "/",
    display: "standalone",
    background_color: "#FFFFFF",
    theme_color: THEME_COLOR,
    lang: "fr",
    icons: [{ src: "/icon.png", sizes: "1080x1080", type: "image/png" }],
    related_applications: [
      { platform: "play", id: "com.datkominformatics.connect", url: "https://play.google.com/store/apps/details?id=com.datkominformatics.connect" },
      { platform: "itunes", url: "https://apps.apple.com/app/id6450648447" },
    ],
  };
}
