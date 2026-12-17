import { NextResponse, type NextRequest } from "next/server";
import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

const intl = createMiddleware(routing);

export default function middleware(request: NextRequest) {
  // Un agent qui demande du Markdown reçoit la version texte de la page.
  if (request.headers.get("accept")?.includes("text/markdown")) {
    const { pathname } = request.nextUrl;
    const url = request.nextUrl.clone();
    url.pathname = `/md${pathname === "/" ? "" : pathname}`;
    return NextResponse.rewrite(url);
  }
  return intl(request);
}

export const config = {
  // Ni les fichiers, ni les liens de sortie (/s/…), ni .well-known, ni les versions Markdown.
  matcher: ["/((?!_next|_vercel|s/|md(?:/|$)|\\.well-known|.*\\..*).*)"],
};
