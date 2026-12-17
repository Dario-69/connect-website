import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const defaultMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  icons: {
    icon: [{ url: "/icon.png", sizes: "1080x1080", type: "image/png" }],
    apple: [{ url: "/apple-icon.png" }],
  },
  formatDetection: { telephone: false, email: false, address: false },
};
