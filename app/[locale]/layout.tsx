import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import {
  getMessages,
  getTranslations,
  setRequestLocale,
} from "next-intl/server";
import { hasLocale } from "next-intl";
import { routing, type Locale } from "@/i18n/routing";
import { fontVariables } from "@/lib/fonts";
import { createMetadata } from "@/lib/metadata";
import { THEME_COLOR } from "@/lib/site";
import { siteGraph } from "@/lib/structured-data";
import { JsonLd } from "@/components/seo/JsonLd";
import { AppProviders } from "@/components/providers/AppProviders";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ScrollAnimations } from "@/components/motion/ScrollAnimations";
import { WebMcpTools } from "@/components/agents/WebMcpTools";
import "../globals.css";

const CLIENT_NAMESPACES = ["common", "nav", "footer"] as const;

function pick(messages: Record<string, unknown>, keys: readonly string[]) {
  return Object.fromEntries(
    keys.filter((key) => key in messages).map((key) => [key, messages[key]]),
  );
}

type LocaleLayoutProps = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });

  return {
    ...createMetadata({
      title: t("title"),
      description: t("description"),
      locale: locale as Locale,
      absoluteTitle: true,
    }),
    keywords: t("keywords"),
  };
}

export const viewport: Viewport = {
  themeColor: THEME_COLOR,
  colorScheme: "light",
};

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const allMessages = await getMessages();
  // Le navigateur ne reçoit que les textes des composants client (en-tête, menu, pied de page,
  // boutons des stores) : le reste est rendu côté serveur et n'alourdit pas la page.
  const messages = pick(allMessages, CLIENT_NAMESPACES);
  const t = await getTranslations({ locale, namespace: "metadata" });

  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        {/* Cache les éléments animés avant le premier rendu, sauf si l'animation est réduite */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('anim')",
          }}
        />
        <noscript>
          <style>
            {
              ".anim [data-anim]{opacity:1!important;visibility:visible!important;clip-path:none!important}.anim .w>span{transform:none!important}"
            }
          </style>
        </noscript>
      </head>
      <body className={`${fontVariables} font-body antialiased`}>
        <JsonLd data={siteGraph(locale as Locale, t("description"))} />
        <NextIntlClientProvider messages={messages}>
          <AppProviders>
            <div className="flex min-h-screen flex-col">
              <Header />
              <main className="flex-1">{children}</main>
              <Footer />
            </div>
            <ScrollAnimations />
            <WebMcpTools />
          </AppProviders>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
