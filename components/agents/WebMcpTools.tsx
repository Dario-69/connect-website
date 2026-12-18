"use client";

import { useEffect } from "react";
import { useLocale } from "next-intl";
import { APP_STORE_URL, HELP_EMAIL, PLAY_STORE_URL } from "@/lib/constants";

/**
 * Outils WebMCP pour les agents du navigateur (navigator.modelContext, encore expérimental).
 * Lecture seule : rien n'est envoyé, rien n'est modifié. Sans l'API, ce composant ne fait rien.
 */

type ToolResult = { content: { type: "text"; text: string }[] };
type Tool = {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  annotations?: Record<string, unknown>;
  execute: (input: Record<string, unknown>) => Promise<ToolResult>;
};
type ModelContext = {
  registerTool?: (tool: Tool) => unknown;
  unregisterTool?: (name: string) => unknown;
};

const text = (value: string): ToolResult => ({
  content: [{ type: "text", text: value }],
});

const PAGES = [
  "",
  "/safety",
  "/help",
  "/download",
  "/delete-account",
  "/about",
  "/press",
  "/cities",
  "/privacy",
  "/terms",
  "/legal-notice",
  "/child-safety",
];

export function WebMcpTools() {
  const locale = useLocale();

  useEffect(() => {
    const modelContext = (
      navigator as Navigator & { modelContext?: ModelContext }
    ).modelContext;
    if (!modelContext?.registerTool) return;

    const prefix = locale === "en" ? "/md/en" : "/md";
    const readPage = async (path: string) => {
      const response = await fetch(`${prefix}${path}`);
      return response.ok ? response.text() : null;
    };

    const tools: Tool[] = [
      {
        name: "get_download_links",
        description:
          "Get the links to download the Connect Now app (free, iOS and Android) and the contact email.",
        inputSchema: { type: "object", properties: {} },
        annotations: { readOnlyHint: true },
        execute: async () =>
          text(
            `App Store: ${APP_STORE_URL}\nGoogle Play: ${PLAY_STORE_URL}\nContact: ${HELP_EMAIL}`,
          ),
      },
      {
        name: "search_help",
        description:
          "Search the Connect Now help center (questions and answers about outings, groups, places, safety, account and data). Returns the matching questions with their answers.",
        inputSchema: {
          type: "object",
          properties: {
            query: {
              type: "string",
              description: "Words to look for, e.g. 'cancel' or 'price'.",
            },
          },
          required: ["query"],
        },
        annotations: { readOnlyHint: true },
        execute: async ({ query }) => {
          const markdown = await readPage("/help");
          if (!markdown)
            return text("The help center is unavailable right now.");
          const words = String(query ?? "")
            .toLowerCase()
            .split(/\s+/)
            .filter((word) => word.length > 1);
          // Une entrée = une question en gras suivie de sa réponse.
          const entries = markdown
            .split(/\n(?=\*\*)/)
            .filter((entry) => entry.startsWith("**"));
          const matches = entries.filter((entry) =>
            words.every((word) => entry.toLowerCase().includes(word)),
          );
          return text(
            matches.length
              ? matches.slice(0, 8).join("\n").trim()
              : `No answer found. Write to ${HELP_EMAIL}.`,
          );
        },
      },
      {
        name: "read_page",
        description:
          "Read a page of the Connect Now website as Markdown. Pages: home (''), /safety, /help, /download, /delete-account, /about, /press, /cities, /privacy, /terms, /legal-notice, /child-safety.",
        inputSchema: {
          type: "object",
          properties: {
            path: {
              type: "string",
              enum: PAGES,
              description: "Page path, '' for the home page.",
            },
          },
          required: ["path"],
        },
        annotations: { readOnlyHint: true },
        execute: async ({ path }) => {
          const page = String(path ?? "");
          if (!PAGES.includes(page)) return text("Unknown page.");
          return text((await readPage(page)) ?? "Page unavailable.");
        },
      },
    ];

    for (const tool of tools) {
      try {
        modelContext.registerTool?.(tool);
      } catch {
        // Outil déjà déclaré (navigation côté client) : on garde le premier.
      }
    }
    return () => {
      for (const tool of tools) modelContext.unregisterTool?.(tool.name);
    };
  }, [locale]);

  return null;
}
