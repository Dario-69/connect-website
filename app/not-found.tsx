import { fontVariables } from "@/lib/fonts";
import "./globals.css";

/**
 * 404 hors langue (adresses que le middleware ne traite pas, ex. un fichier absent).
 * Il n'y a pas de layout racine : cette page porte donc son propre <html>.
 */
export default function RootNotFound() {
  return (
    <html lang="fr">
      <body className={`${fontVariables} font-body antialiased`}>
        <main className="flex min-h-screen flex-col items-center justify-center bg-yellow px-6 text-center">
          <p className="display text-[clamp(7rem,26vw,18rem)] leading-none text-ink">
            404
          </p>
          <h1 className="display mt-6 text-[clamp(2.25rem,5vw,4rem)] text-ink">
            Cette page n&apos;existe pas.
          </h1>
          <p className="mt-3 text-lg text-ink">This page doesn&apos;t exist.</p>
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- hors du contexte de langue */}
          <a
            href="/"
            className="mt-10 inline-flex h-14 items-center rounded-full bg-ink px-8 font-medium text-white"
          >
            Connect Now
          </a>
        </main>
      </body>
    </html>
  );
}
