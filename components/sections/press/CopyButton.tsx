"use client";

import { useState } from "react";

/** Copie un texte dans le presse-papiers et le confirme deux secondes. */
export function CopyButton({
  text,
  label,
  done,
}: {
  text: string;
  label: string;
  done: string;
}) {
  const [copied, setCopied] = useState(false);

  return (
    <button
      type="button"
      onClick={async () => {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      }}
      className="inline-flex h-11 items-center rounded-full bg-ink px-5 text-sm font-medium text-white transition-colors hover:bg-yellow hover:text-ink"
      aria-live="polite"
    >
      {copied ? done : label}
    </button>
  );
}
