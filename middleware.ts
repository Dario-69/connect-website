import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  // Ni les fichiers, ni les liens de sortie (/s/…), ni .well-known.
  matcher: ["/((?!_next|_vercel|s/|\\.well-known|.*\\..*).*)"],
};
